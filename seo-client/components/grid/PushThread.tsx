"use client";

import {
  ALargeSmall,
  AtSign,
  ChevronDown,
  GitBranch,
  Mic,
  MoreVertical,
  Paperclip,
  Plus,
  Send,
  Slash,
  Smile,
  UserRound,
  Video,
  Webhook,
  X,
} from "lucide-react";
import Image from "next/image";
import {
  type FormEvent,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import Reveal from "@/app/(landing)/_components/Reveal";

/** Every message gets this answer: the thread is a demo, nothing leaves it. */
const REPLY = "Hi there !!";
const REPLY_DELAY = 900;
const SEND_LATER_DELAY = 5000;
const DRAFT = "update the README";
const EMOJIS = ["👋", "👍", "🎉", "🚀", "✅", "👀"];

type Sender = "GitHub" | "DaemonDoc" | "Providers" | "You";

interface Message {
  id: number;
  from: Sender;
  text: string;
  bold?: boolean;
  file?: string;
}

const OPENING: Message[] = [
  {
    id: 1,
    from: "GitHub",
    text: "New push to main. The webhook picked it up and queued a run.",
  },
  {
    id: 2,
    from: "DaemonDoc",
    text: "Only some of the code changed, so I'll patch those README sections and leave the rest as it is.",
  },
  {
    id: 3,
    from: "Providers",
    text: "Gemini is rate-limited. Sarvam is stepping in so the run doesn't stall.",
  },
];

const AVATARS: Record<Sender, React.ReactNode> = {
  GitHub: <GitBranch size={18} />,
  DaemonDoc: (
    <Image
      src="/mascot-bust.png"
      alt=""
      width={72}
      height={86}
      className="h-8 w-auto"
    />
  ),
  Providers: <Webhook size={18} />,
  You: <UserRound size={18} />,
};

function ToolButton({
  label,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`grid h-8 w-7 shrink-0 cursor-pointer place-items-center rounded-md transition-colors hover:bg-white/[0.07] hover:text-[#e7e8ea] aria-pressed:bg-white/10 aria-pressed:text-[#f7f8f8] ${className}`}
      {...props}
    />
  );
}

const MENU =
  "absolute z-10 rounded-lg border border-white/10 bg-[#1c1d1f] p-1 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.9)]";
const MENU_ITEM =
  "block w-full cursor-pointer rounded-md px-3 py-1.5 text-left text-[13px] whitespace-nowrap text-[#d0d6e0] hover:bg-white/[0.07]";

export default function PushThread() {
  const [messages, setMessages] = useState(OPENING);
  const [draft, setDraft] = useState(DRAFT);
  const [bold, setBold] = useState(false);
  const [file, setFile] = useState<string>();
  const [menu, setMenu] = useState<"thread" | "emoji" | "send">();
  const [notice, setNotice] = useState("");
  const [replies, setReplies] = useState(0);

  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const nextId = useRef(OPENING.length + 1);
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());

  const canSend = draft.trim() !== "" || file !== undefined;

  const later = (run: () => void, ms: number) => {
    const timer = setTimeout(() => {
      timers.current.delete(timer);
      run();
    }, ms);
    timers.current.add(timer);
  };
  const cancelTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current.clear();
  };
  useEffect(() => cancelTimers, []);

  // Scrolls the thread only: scrollIntoView would move the whole page.
  useEffect(() => {
    list.current?.scrollTo({
      top: list.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, replies]);

  const add = (message: Omit<Message, "id">) => {
    const id = nextId.current++;
    setMessages((all) => [...all, { id, ...message }]);
  };

  /** Posts the draft, now or after a delay, then answers it. */
  const send = (delay = 0) => {
    if (!canSend) return;
    const message = { from: "You" as const, text: draft.trim(), bold, file };
    setDraft("");
    setFile(undefined);
    setMenu(undefined);
    setNotice(delay ? "Sending in 5 seconds..." : "");

    const post = () => {
      setNotice("");
      add(message);
      setReplies((count) => count + 1);
      later(() => {
        setReplies((count) => count - 1);
        add({ from: "DaemonDoc", text: REPLY });
      }, REPLY_DELAY);
    };
    if (delay) later(post, delay);
    else post();
    input.current?.focus();
  };

  const reset = () => {
    cancelTimers();
    setMessages(OPENING);
    setDraft(DRAFT);
    setBold(false);
    setFile(undefined);
    setMenu(undefined);
    setNotice("");
    setReplies(0);
  };

  const insert = (text: string) => {
    setDraft((current) => current + text);
    setMenu(undefined);
    input.current?.focus();
  };

  const toggle = (name: NonNullable<typeof menu>) =>
    setMenu((open) => (open === name ? undefined : name));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    send();
  };

  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key === "Escape") setMenu(undefined);
  };

  return (
    <div
      onKeyDown={closeOnEscape}
      className="relative flex h-[34rem] w-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#121314] bg-[radial-gradient(90%_55%_at_100%_0%,rgba(255,255,255,0.05),transparent_70%)] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.9)] md:h-full md:w-[29rem]"
    >
      <div className="relative flex items-center gap-3 border-b border-white/[0.07] px-5 py-3">
        <Webhook size={17} className="text-[#8a8f98]" />
        <span className="text-[15px] font-semibold text-[#f7f8f8]">Push</span>
        <span className="text-[13px] text-[#8a8f98]">#main</span>
        <ToolButton
          label="Thread options"
          aria-expanded={menu === "thread"}
          onClick={() => toggle("thread")}
          className="ml-auto text-[#62666d]"
        >
          <MoreVertical size={16} />
        </ToolButton>
        {menu === "thread" && (
          <div className={`${MENU} top-12 right-4`}>
            <button type="button" className={MENU_ITEM} onClick={reset}>
              Reset chat
            </button>
          </div>
        )}
      </div>

      <div
        ref={list}
        role="log"
        aria-label="Push thread"
        className="flex min-h-0 flex-1 [scrollbar-width:none] flex-col overflow-y-auto overscroll-contain px-5 [&::-webkit-scrollbar]:hidden"
      >
        <div className="mt-auto space-y-5 py-5">
          {messages.map((message, i) => {
            const opening = message.id <= OPENING.length;
            return (
              <Reveal
                key={message.id}
                immediate={!opening}
                delay={opening ? 0.15 + i * 0.25 : 0}
                duration={opening ? 0.9 : 0.45}
                y={12}
                blur={4}
                className="flex gap-3.5"
              >
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-lg border border-white/[0.08] bg-white/[0.05] text-[#c9ccd1]"
                >
                  {AVATARS[message.from]}
                </span>
                <div className="min-w-0">
                  <p className="text-sm">
                    <span className="font-semibold text-[#f7f8f8]">
                      {message.from}
                    </span>{" "}
                    <span className="text-xs text-[#62666d]">just now</span>
                  </p>
                  {message.text && (
                    <p
                      className={`mt-0.5 text-sm leading-relaxed break-words ${message.bold ? "font-bold text-[#f7f8f8]" : "text-[#a9afb9]"}`}
                    >
                      {message.text}
                    </p>
                  )}
                  {message.file && (
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[#8a8f98]">
                      <Paperclip size={12} className="shrink-0" />
                      <span className="truncate">{message.file}</span>
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}

          {replies > 0 && (
            <p className="animate-text-shimmer w-fit pl-[3.375rem] text-xs">
              DaemonDoc is typing...
            </p>
          )}
        </div>
      </div>

      <form
        onSubmit={submit}
        className="relative m-3.5 mt-0 rounded-xl border border-white/[0.08] bg-[#17181a] p-3 transition-colors focus-within:border-[#428EF2]/40"
      >
        <div className="flex items-center gap-1.5 text-sm">
          <span className="shrink-0 rounded bg-[#428EF2]/20 px-1.5 py-0.5 font-medium text-[#a9ccff]">
            @DaemonDoc
          </span>
          <input
            ref={input}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onFocus={() => setMenu(undefined)}
            aria-label="Message DaemonDoc"
            placeholder="Type a message"
            maxLength={200}
            autoComplete="off"
            className={`min-w-0 flex-1 bg-transparent py-0.5 text-[#e7e8ea] caret-white outline-none placeholder:text-[#62666d] focus-visible:!outline-none ${bold ? "font-bold" : ""}`}
          />
        </div>

        <div className="mt-2 flex h-6 items-center text-xs text-[#8a8f98]">
          {file ? (
            <span className="flex min-w-0 items-center gap-1.5 rounded-md bg-white/[0.06] px-2 py-1">
              <Paperclip size={12} className="shrink-0" />
              <span className="truncate">{file}</span>
              <button
                type="button"
                aria-label="Remove attachment"
                onClick={() => setFile(undefined)}
                className="cursor-pointer hover:text-white"
              >
                <X size={12} />
              </button>
            </span>
          ) : (
            <span aria-live="polite">{notice}</span>
          )}
        </div>

        <div className="mt-2 flex items-center gap-1 text-[#6b6f76] sm:gap-1.5">
          {/* Only the file's name is shown; the file is never read or sent. */}
          <input
            ref={picker}
            type="file"
            hidden
            onChange={(event) => {
              setFile(event.target.files?.[0]?.name);
              event.target.value = "";
            }}
          />
          <ToolButton
            label="Attach a file"
            onClick={() => picker.current?.click()}
            className="w-8 rounded-full bg-white/[0.06]"
          >
            <Plus size={16} />
          </ToolButton>
          <ToolButton
            label="Bold text"
            aria-pressed={bold}
            onClick={() => setBold((on) => !on)}
          >
            <ALargeSmall size={18} />
          </ToolButton>
          <ToolButton
            label="Add emoji"
            aria-expanded={menu === "emoji"}
            onClick={() => toggle("emoji")}
          >
            <Smile size={17} />
          </ToolButton>
          <ToolButton label="Mention" onClick={() => insert("@")}>
            <AtSign size={17} />
          </ToolButton>
          <span className="hidden h-5 w-px bg-white/10 sm:block" />
          <ToolButton
            label="Video clip"
            onClick={() => setNotice("Video isn't part of this demo.")}
            className="hidden sm:grid"
          >
            <Video size={17} />
          </ToolButton>
          <ToolButton
            label="Voice message"
            onClick={() => setNotice("Voice isn't part of this demo.")}
            className="hidden sm:grid"
          >
            <Mic size={17} />
          </ToolButton>
          <ToolButton
            label="Command"
            onClick={() => insert("/")}
            className="hidden sm:grid"
          >
            <Slash size={15} />
          </ToolButton>

          <span
            className={`ml-auto flex h-8 shrink-0 items-center overflow-hidden rounded-lg bg-gradient-to-b from-[#5BAFFB] to-[#3D8FEC] text-white transition-opacity ${canSend ? "" : "opacity-40"}`}
          >
            <button
              type="submit"
              aria-label="Send message"
              disabled={!canSend}
              className="h-full cursor-pointer px-2.5 hover:bg-white/10 disabled:cursor-default"
            >
              <Send size={14} />
            </button>
            <span className="h-4 w-px bg-white/25" />
            <button
              type="button"
              aria-label="Send options"
              aria-expanded={menu === "send"}
              disabled={!canSend}
              onClick={() => toggle("send")}
              className="h-full cursor-pointer px-1.5 hover:bg-white/10 disabled:cursor-default"
            >
              <ChevronDown size={14} />
            </button>
          </span>
        </div>

        {menu === "emoji" && (
          <div className={`${MENU} bottom-12 left-3 flex`}>
            {EMOJIS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                aria-label={`Insert ${emoji}`}
                onClick={() => insert(emoji)}
                className="h-8 w-8 cursor-pointer rounded-md text-base hover:bg-white/[0.08]"
              >
                {emoji}
              </button>
            ))}
          </div>
        )}
        {menu === "send" && canSend && (
          <div className={`${MENU} right-3 bottom-12`}>
            <button type="button" className={MENU_ITEM} onClick={() => send()}>
              Send now
            </button>
            <button
              type="button"
              className={MENU_ITEM}
              onClick={() => send(SEND_LATER_DELAY)}
            >
              Send in 5 seconds
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
