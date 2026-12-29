import { create } from "zustand";
import type { AvatarState } from "@/components/shared/ai-avatar";

export interface AssistantLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  links?: AssistantLink[];
}

export const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Hey! I'm Dev's AI guide. Ask me about his 4+ years at Gateway Group of Companies, career timeline, tech stack, 7 featured projects, or availability.",
  links: [
    { label: "Selected Work", href: "/projects" },
    { label: "Career Journey", href: "/about#journey" },
  ],
};

let messageSeq = 0;
let speakingTimer: ReturnType<typeof setTimeout> | null = null;
let activeController: AbortController | null = null;

function createMsgId(prefix: string): string {
  messageSeq += 1;
  return `${prefix}-${messageSeq}`;
}

interface AssistantStoreState {
  messages: ChatMessage[];
  avatarState: AvatarState;
  isSending: boolean;
  sendQuestion: (rawQuestion: string) => Promise<void>;
  resetConversation: () => void;
}

export const useAssistantStore = create<AssistantStoreState>((set, get) => ({
  messages: [WELCOME_MESSAGE],
  avatarState: "idle",
  isSending: false,

  sendQuestion: async (rawQuestion) => {
    const clean = rawQuestion.trim();
    if (!clean || get().isSending) return;

    if (speakingTimer) {
      clearTimeout(speakingTimer);
      speakingTimer = null;
    }
    activeController?.abort();
    const controller = new AbortController();
    activeController = controller;

    const userMsg: ChatMessage = {
      id: createMsgId("u"),
      role: "user",
      text: clean,
    };

    set((state) => ({
      messages: [...state.messages, userMsg],
      isSending: true,
      avatarState: "thinking",
    }));

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: clean }),
        signal: controller.signal,
      });

      const data = (await response.json()) as {
        ok?: boolean;
        answer?: string;
        error?: string;
        links?: AssistantLink[];
      };

      const reply: ChatMessage = {
        id: createMsgId("a"),
        role: "assistant",
        text:
          response.ok && data.answer
            ? data.answer
            : data.error ??
              "I couldn't fetch that right now—feel free to explore Selected Work or reach out directly via Contact.",
        links: data.links,
      };

      set((state) => ({
        messages: [...state.messages, reply],
        avatarState: "speaking",
      }));

      speakingTimer = setTimeout(() => {
        set({ avatarState: "idle" });
        speakingTimer = null;
      }, 1600);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
      set((state) => ({
        messages: [
          ...state.messages,
          {
            id: createMsgId("e"),
            role: "assistant",
            text: "Something interrupted the reply—please try again or head to the Contact page.",
            links: [{ label: "Contact Dev", href: "/contact" }],
          },
        ],
        avatarState: "idle",
      }));
    } finally {
      if (activeController === controller) {
        activeController = null;
      }
      set({ isSending: false });
    }
  },

  resetConversation: () => {
    activeController?.abort();
    activeController = null;
    if (speakingTimer) {
      clearTimeout(speakingTimer);
      speakingTimer = null;
    }
    set({
      messages: [WELCOME_MESSAGE],
      avatarState: "idle",
      isSending: false,
    });
  },
}));
