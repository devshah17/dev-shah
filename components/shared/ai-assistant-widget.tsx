"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Send, X } from "lucide-react";
import { AiAvatar, type AvatarState } from "@/components/shared/ai-avatar";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  links?: { label: string; href: string; external?: boolean }[];
}

const STARTER_PROMPTS = [
  "Walk me through Dev's career timeline",
  "What's Dev's tech stack?",
  "Tell me about his projects",
  "How can I contact or hire Dev?",
] as const;

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Hey! I'm Dev's AI guide. Ask me about his 4+ years at Gateway Group of Companies, career timeline, tech stack, 7 featured projects, or availability.",
  links: [
    { label: "Selected Work", href: "/projects" },
    { label: "Career Journey", href: "/about#journey" },
  ],
};

interface AiAssistantWidgetProps {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}

export function AiAssistantWidget({
  open,
  onOpen,
  onClose,
}: AiAssistantWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [avatarState, setAvatarState] = useState<AvatarState>("idle");
  const [sending, setSending] = useState(false);
  const msgCounterRef = useRef(0);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  function nextMsgId(prefix: string) {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  }

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  async function askQuestion(question: string) {
    const clean = question.trim();
    if (!clean || sending) return;

    const userMsg: ChatMessage = {
      id: nextMsgId("u"),
      role: "user",
      text: clean,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setSending(true);
    setAvatarState("thinking");

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: clean }),
      });

      const data = (await response.json()) as {
        ok: boolean;
        answer?: string;
        links?: ChatMessage["links"];
      };

      const reply: ChatMessage = {
        id: nextMsgId("a"),
        role: "assistant",
        text:
          data.answer ??
          "I couldn't fetch that right now—feel free to explore Selected Work or reach out directly via Contact.",
        links: data.links,
      };

      setMessages((prev) => [...prev, reply]);
      setAvatarState("speaking");
      window.setTimeout(() => setAvatarState("idle"), 1600);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: nextMsgId("e"),
          role: "assistant",
          text: "Something interrupted the reply—please try again or head to the Contact page.",
          links: [{ label: "Contact Dev", href: "/contact" }],
        },
      ]);
      setAvatarState("idle");
    } finally {
      setSending(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void askQuestion(input);
  }

  return (
    <>
      {/* Floating bottom-right launcher */}
      <AnimatePresence>
        {!open ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 16 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 sm:bottom-6 sm:right-6"
          >
            <button
              type="button"
              onClick={onOpen}
              aria-label="Open Dev's AI portfolio assistant"
              className="group flex cursor-pointer items-center gap-2.5 rounded-full border border-border bg-card/95 p-1.5 pr-4 shadow-[0_14px_34px_-12px_rgba(35,33,31,0.28)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-brand-border dark:border-[#ff8a4c]/35 dark:shadow-[0_14px_34px_-10px_rgba(255,106,36,0.38)]"
            >
              <AiAvatar state="idle" size="sm" />
              <span className="hidden text-left sm:block">
                <span className="block text-xs font-semibold leading-tight text-foreground">
                  Ask Dev&apos;s AI
                </span>
                <span className="block text-[10.5px] leading-tight text-ink-muted">
                  Skills, work &amp; hiring
                </span>
              </span>
              <span className="text-xs font-semibold text-foreground sm:hidden">
                Ask AI
              </span>
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Floating chat drawer */}
      <AnimatePresence>
        {open ? (
          <motion.section
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Dev's AI portfolio assistant"
            className="fixed bottom-4 right-4 z-50 flex h-[min(560px,82vh)] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-[26px] border border-border bg-card shadow-[0_28px_64px_-24px_rgba(0,0,0,0.38)] sm:bottom-6 sm:right-6 dark:border-[#ff8a4c]/35"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-border bg-surface/65 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <AiAvatar state={avatarState} size="sm" />
                <div>
                  <h2 className="font-editorial text-sm font-bold text-foreground">
                    Dev&apos;s AI Guide
                  </h2>
                  <p className="text-[11px] text-ink-muted">
                    {avatarState === "thinking"
                      ? "Thinking..."
                      : "Answers from verified profile"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close AI assistant"
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-background hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex flex-col",
                    msg.role === "user" ? "items-end" : "items-start",
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed",
                      msg.role === "user"
                        ? "btn-brand-shiny rounded-br-sm font-medium"
                        : "rounded-bl-sm border border-border bg-surface/75 text-foreground",
                    )}
                  >
                    {msg.text}
                  </div>
                  {msg.links && msg.links.length > 0 ? (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.links.map((link) =>
                        link.external ? (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-brand-border bg-brand-soft px-2.5 py-1 text-[11px] font-medium text-brand-ink transition-colors hover:bg-brand hover:text-brand-foreground"
                          >
                            {link.label}
                            <ArrowUpRight className="size-3" />
                          </a>
                        ) : (
                          <Link
                            key={link.label}
                            href={link.href}
                            onClick={onClose}
                            className="inline-flex items-center gap-1 rounded-full border border-brand-border bg-brand-soft px-2.5 py-1 text-[11px] font-medium text-brand-ink transition-colors hover:bg-brand hover:text-brand-foreground"
                          >
                            {link.label}
                            <ArrowUpRight className="size-3" />
                          </Link>
                        ),
                      )}
                    </div>
                  ) : null}
                </div>
              ))}

              {messages.length === 1 ? (
                <div className="pt-2">
                  <p className="mb-2 text-[11px] font-medium text-ink-muted">
                    Quick questions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void askQuestion(prompt)}
                        className="cursor-pointer rounded-full border border-border bg-background px-3 py-1.5 text-[11.5px] font-medium text-ink-secondary transition-colors hover:border-brand-border hover:text-brand-ink"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              <div ref={scrollEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-border bg-background p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about skills, projects, availability..."
                className="h-10 flex-1 rounded-full border border-input bg-card px-4 text-[13px] text-foreground outline-none placeholder:text-ink-muted focus:border-brand-bright focus:ring-2 focus:ring-ring/25"
                aria-label="Ask Dev's AI a question"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                aria-label="Send question"
                className="btn-brand-shiny inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full disabled:opacity-50"
              >
                <Send className="size-4" />
              </button>
            </form>
          </motion.section>
        ) : null}
      </AnimatePresence>
    </>
  );
}
