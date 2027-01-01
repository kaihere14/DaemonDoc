import { describe, it, expect, vi, beforeEach } from "vitest";
import jwt from "jsonwebtoken";
import { decrypt, encrypt } from "../../utils/crypto.js";

const axiosGet = vi.fn();
const axiosPost = vi.fn();
vi.mock("axios", () => ({ default: { get: axiosGet, post: axiosPost } }));

vi.mock("../../utils/redis.js", () => ({ redis: { del: vi.fn() } }));
vi.mock("../../schema/provider.schema.js", () => ({ default: {} }));

const githubDelete = vi.fn();
vi.mock("../../utils/githubApiClient.js", () => ({
  GITHUB_API_BASE: "https://api.github.com",
  githubDelete,
}));

const savedUsers = [];
class FakeUser {
  static findOne = vi.fn();
  static findById = vi.fn();
  static deleteOne = vi.fn();

  constructor(fields) {
    Object.assign(this, { _id: "new-user" }, fields);
  }

  async save() {
    savedUsers.push(this);
  }
}
vi.mock("../../schema/user.schema.js", () => ({
  default: FakeUser,
  SUPPORTED_COMMIT_TYPES: [],
  SUPPORTED_LLM_PROVIDERS: [],
}));

const activeRepo = { find: vi.fn(), deleteMany: vi.fn() };
vi.mock("../../schema/activeRepo.js", () => ({ default: activeRepo }));

const userLog = { deleteMany: vi.fn() };
vi.mock("../../schema/userLog.schema.js", () => ({ default: userLog }));

const { githubCallBack, deleteAccount } = await import("../oauthcontroller.js");

function mockRes() {
  const res = { redirect: vi.fn(), json: vi.fn() };
  res.status = vi.fn().mockReturnValue(res);
  return res;
}

beforeEach(() => {
  vi.resetAllMocks();
  savedUsers.length = 0;
});

describe("githubCallBack", () => {
  const GITHUB_RESPONSES = {
    "https://api.github.com/user": {
      id: 42,
      login: "octo",
      avatar_url: "avatar",
      email: null,
    },
    "https://api.github.com/user/emails": [
      { email: "old@example.com", primary: false, verified: true },
      { email: "main@example.com", primary: true, verified: true },
    ],
  };

  beforeEach(() => {
    process.env.FRONTEND_URL = "https://app.example.com";
    axiosPost.mockResolvedValue({ data: { access_token: "gho_new" } });
    axiosGet.mockImplementation(async (url) => ({
      data: GITHUB_RESPONSES[url],
    }));
  });

  function sessionUserId(res) {
    const [, redirectUrl] = res.redirect.mock.calls[0];
    const token = new URL(redirectUrl).hash.replace("#accessToken=", "");
    return jwt.verify(token, process.env.JWT_SECRET).userId;
  }

  it("signs up a new user with an encrypted token and a working session", async () => {
    FakeUser.findOne.mockResolvedValue(null);
    const res = mockRes();

    await githubCallBack({ query: { code: "code" } }, res);

    const [user] = savedUsers;
    expect(user).toMatchObject({ githubId: 42, email: "main@example.com" });
    expect(JSON.stringify(user)).not.toContain("gho_new");
    expect(decrypt(user.githubAccessToken)).toBe("gho_new");
    expect(sessionUserId(res)).toBe("new-user");
  });

  it("refreshes the stored token when an existing user signs in again", async () => {
    const existingUser = new FakeUser({
      _id: "existing-user",
      githubId: 42,
      githubAccessToken: encrypt("gho_old"),
    });
    FakeUser.findOne.mockResolvedValue(existingUser);
    const res = mockRes();

    await githubCallBack({ query: { code: "code" } }, res);

    expect(savedUsers).toEqual([existingUser]);
    expect(decrypt(existingUser.githubAccessToken)).toBe("gho_new");
    expect(sessionUserId(res)).toBe("existing-user");
  });

  it("issues no session when GitHub rejects the code", async () => {
    axiosPost.mockRejectedValue(new Error("bad_verification_code"));
    const res = mockRes();

    await githubCallBack({ query: { code: "bad" } }, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.redirect).not.toHaveBeenCalled();
    expect(savedUsers).toEqual([]);
  });
});

describe("deleteAccount", () => {
  it("removes every webhook and all user data even if one webhook fails", async () => {
    FakeUser.findById.mockResolvedValue({
      githubAccessToken: encrypt("gho_token"),
    });
    activeRepo.find.mockResolvedValue([
      { repoOwner: "octo", repoName: "a", webhookId: 1 },
      { repoOwner: "octo", repoName: "b", webhookId: 2 },
    ]);
    githubDelete.mockRejectedValueOnce(new Error("GitHub unavailable"));
    const res = mockRes();

    await deleteAccount({ userId: "user-1" }, res);

    expect(githubDelete).toHaveBeenCalledTimes(2);
    expect(githubDelete).toHaveBeenLastCalledWith(
      "https://api.github.com/repos/octo/b/hooks/2",
      "gho_token",
    );
    expect(FakeUser.deleteOne).toHaveBeenCalledWith({ _id: "user-1" });
    expect(userLog.deleteMany).toHaveBeenCalledWith({ userId: "user-1" });
    expect(activeRepo.deleteMany).toHaveBeenCalledWith({ userId: "user-1" });
    expect(res.status).toHaveBeenCalledWith(200);
  });
});
