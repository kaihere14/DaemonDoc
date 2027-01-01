import { describe, it, expect, vi, beforeEach } from "vitest";
import { encrypt } from "../crypto.js";

// Importing git.worker.js registers its workers, so capture each job handler
// here and run it directly instead of going through Redis.
const jobHandlers = {};
vi.mock("bullmq", () => ({
  Queue: class {},
  Worker: class {
    constructor(queueName, handler) {
      jobHandlers[queueName] = handler;
    }
  },
  UnrecoverableError: class extends Error {},
}));

vi.mock("../redis.js", () => ({
  redis: { del: vi.fn() },
  readmeConnection: {},
}));
vi.mock("../../services/convex.service.js", () => ({ liveUpdate: vi.fn() }));

const emailQueueAdd = vi.fn();
vi.mock("../../services/email.queue.js", () => ({
  emailQueue: { add: emailQueueAdd },
}));

const userFindById = vi.fn();
vi.mock("../../schema/user.schema.js", () => ({
  default: { findById: userFindById },
}));

const activeRepoFindOne = vi.fn();
vi.mock("../../schema/activeRepo.js", () => ({
  default: { findOne: activeRepoFindOne },
}));

const userLog = {
  create: vi.fn(),
  findOneAndUpdate: vi.fn(),
  findByIdAndUpdate: vi.fn(),
};
vi.mock("../../schema/userLog.schema.js", () => ({ default: userLog }));

const github = {
  getCommit: vi.fn(),
  getRepoTree: vi.fn(),
  getFileContent: vi.fn(),
  commitFile: vi.fn(),
  raisePr: vi.fn(),
};
vi.mock("../../services/github.service.js", async (importOriginal) => ({
  ...(await importOriginal()),
  ...github,
}));

const llmGenerate = vi.fn();
const llmCleanup = vi.fn();
vi.mock("../../llm/llm.service.js", () => ({
  LlmService: class {
    generate = llmGenerate;
    cleanup = llmCleanup;
  },
}));

await import("../git.worker.js");

const LOG_ID = "log-1";
const GITHUB_TOKEN = "gho_token";
const COMMIT = { commit: { sha: "readme-commit-sha" } };
const PULL_REQUEST = {
  ...COMMIT,
  pullRequest: { url: "https://github.com/octo/app/pull/1" },
};

function expectFinalLog(action, status) {
  expect(userLog.findByIdAndUpdate).toHaveBeenLastCalledWith(
    LOG_ID,
    expect.objectContaining({ action, status }),
    expect.anything(),
  );
}

beforeEach(() => {
  vi.resetAllMocks();
  userLog.create.mockResolvedValue({ _id: LOG_ID });
  userLog.findOneAndUpdate.mockResolvedValue({ _id: LOG_ID });
  github.commitFile.mockResolvedValue(COMMIT);
  github.raisePr.mockResolvedValue(PULL_REQUEST);
});

describe("README generation job", () => {
  const user = {
    email: "octo@example.com",
    githubAccessToken: encrypt(GITHUB_TOKEN),
    llmProviderPriority: ["sarvam", "gemini"],
  };
  const repoFiles = {
    "README.md": { content: "# Old", sha: "old-readme-sha", size: 5 },
    "package.json": { content: '{"name":"app"}', sha: "pkg-sha", size: 14 },
  };

  function runGeneration() {
    return jobHandlers["readme-generation"]({
      id: "job-1",
      data: {
        userId: "user-1",
        repoId: 1,
        repoName: "app",
        repoFullName: "octo/app",
        repoOwner: "octo",
        defaultBranch: "main",
        commitSha: "abcdef1234567",
      },
    });
  }

  beforeEach(() => {
    userFindById.mockResolvedValue(user);
    activeRepoFindOne.mockResolvedValue({ repoId: 1 });
    github.getCommit.mockResolvedValue({
      files: [{ filename: "package.json", status: "modified" }],
    });
    github.getRepoTree.mockResolvedValue({
      tree: Object.keys(repoFiles).map((path) => ({ path, type: "blob" })),
    });
    github.getFileContent.mockImplementation(
      async (_token, _owner, _repo, path) => repoFiles[path] ?? null,
    );
    llmGenerate.mockResolvedValue({ readme: "# New", mode: "patch" });
  });

  it("scans the repository, generates a README and commits it over the old one", async () => {
    await runGeneration();

    expect(llmGenerate).toHaveBeenCalledWith(
      expect.objectContaining({
        existingReadme: "# Old",
        providersPriority: ["sarvam", "gemini"],
        fullCodebase: expect.arrayContaining([
          expect.objectContaining({ path: "package.json" }),
        ]),
      }),
    );
    // The "[skip ci]" marker is what stops our own commit from triggering
    // another generation through the webhook.
    expect(github.commitFile).toHaveBeenCalledWith(
      GITHUB_TOKEN,
      "octo",
      "app",
      "README.md",
      "# New",
      expect.stringContaining("[skip ci]"),
      "main",
      "old-readme-sha",
    );
    expect(github.raisePr).not.toHaveBeenCalled();
    expectFinalLog("README_GENERATION_SUCCESS", "success");
    expect(emailQueueAdd).toHaveBeenCalledExactlyOnceWith(
      "send-readme-success",
      expect.objectContaining({ to: user.email }),
    );
  });

  it("raises a pull request instead of pushing when the user prefers it", async () => {
    userFindById.mockResolvedValue({
      ...user,
      preferredCommitType: "pull-request",
    });

    await runGeneration();

    expect(github.raisePr).toHaveBeenCalledOnce();
    expect(github.commitFile).not.toHaveBeenCalled();
    expectFinalLog("README_GENERATION_SUCCESS", "success");
  });

  it("writes nothing to GitHub when the change is not worth documenting", async () => {
    llmGenerate.mockResolvedValue({ skipped: true, reason: "no changes" });

    await runGeneration();

    expect(github.commitFile).not.toHaveBeenCalled();
    expect(github.raisePr).not.toHaveBeenCalled();
    expect(emailQueueAdd).not.toHaveBeenCalled();
    expectFinalLog("README_GENERATION_SKIPPED", "skipped");
  });

  it("does not touch a repository that was deactivated while the job waited", async () => {
    activeRepoFindOne.mockResolvedValue(null);

    await expect(runGeneration()).rejects.toThrow(
      "Active repository not found",
    );

    expect(llmGenerate).not.toHaveBeenCalled();
    expect(github.commitFile).not.toHaveBeenCalled();
    expectFinalLog("README_GENERATION_FAILED", "failed");
  });

  it("marks the run failed and emails the user when every model fails", async () => {
    llmGenerate.mockRejectedValue(new Error("all providers failed"));

    await expect(runGeneration()).rejects.toThrow("all providers failed");

    expect(github.commitFile).not.toHaveBeenCalled();
    expectFinalLog("README_GENERATION_FAILED", "failed");
    expect(emailQueueAdd).toHaveBeenCalledExactlyOnceWith(
      "send-readme-failure",
      expect.objectContaining({ errorMessage: "all providers failed" }),
    );
  });

  it("marks the run failed when GitHub rejects the commit", async () => {
    github.commitFile.mockRejectedValue(new Error("branch is protected"));

    await runGeneration();

    expectFinalLog("README_GENERATION_FAILED", "failed");
    expect(emailQueueAdd).toHaveBeenCalledExactlyOnceWith(
      "send-readme-failure",
      expect.objectContaining({ errorMessage: "branch is protected" }),
    );
  });
});

describe("README cleanup job", () => {
  function runCleanup({ attemptsStarted = 1, preferredCommitType } = {}) {
    return jobHandlers["cleanup-queue"]({
      data: {
        userId: "user-1",
        repoName: "app",
        repoOwner: "octo",
        defaultBranch: "main",
        encryptedAccessToken: encrypt(GITHUB_TOKEN),
        sharedLogId: "shared-log",
        providerPriority: ["gemini", "sarvam"],
        preferredCommitType,
      },
      opts: { attempts: 3 },
      attemptsStarted,
    });
  }

  beforeEach(() => {
    github.getFileContent.mockResolvedValue({
      content: "# Messy",
      sha: "old-readme-sha",
    });
    llmCleanup.mockResolvedValue("# Clean");
  });

  it("commits the cleaned README over the version it read", async () => {
    await runCleanup();

    expect(github.commitFile).toHaveBeenCalledWith(
      GITHUB_TOKEN,
      "octo",
      "app",
      "README.md",
      "# Clean",
      expect.stringContaining("[skip ci]"),
      "main",
      "old-readme-sha",
    );
    expectFinalLog("README_CLEANUP_SUCCESS", "success");
  });

  it("raises a pull request instead of pushing when the user prefers it", async () => {
    await runCleanup({ preferredCommitType: "pull-request" });

    expect(github.raisePr).toHaveBeenCalledOnce();
    expect(github.commitFile).not.toHaveBeenCalled();
  });

  it("never replaces a README with an empty model response", async () => {
    llmCleanup.mockResolvedValue("");

    await expect(runCleanup()).rejects.toThrow("empty content");

    expect(github.commitFile).not.toHaveBeenCalled();
  });

  it("only marks the run failed once the last retry is used up", async () => {
    llmCleanup.mockRejectedValue(new Error("model timeout"));

    await expect(runCleanup({ attemptsStarted: 2 })).rejects.toThrow(
      "model timeout",
    );
    expect(userLog.findByIdAndUpdate).not.toHaveBeenCalled();

    await expect(runCleanup({ attemptsStarted: 3 })).rejects.toThrow(
      "model timeout",
    );
    expectFinalLog("README_CLEANUP_FAILED", "failed");
  });
});
