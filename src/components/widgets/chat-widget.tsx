"use client";

import { MessageSquare, Send, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import { chatWidget } from "@/lib/content";
import { cn } from "@/lib/utils";

type Message = { from: "aimi" | "user"; text: string };

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([{ from: "aimi", text: chatWidget.greeting }]);

  function send(event: FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) {
      return;
    }
    setMessages((prev) => [
      ...prev,
      { from: "user", text },
      {
        from: "aimi",
        text: "Thanks for reaching out! A recruitment specialist will follow up shortly. Meanwhile, feel free to explore the options above."
      }
    ]);
    setDraft("");
  }

  return (
    <div className="widget-layer fixed bottom-5 right-5 flex flex-col items-end gap-3">
      {open ? (
        <div className="w-[min(22rem,calc(100vw-2.5rem))] animate-fade-in overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-soft">
          <div className="flex items-center gap-3 bg-gradient-hero p-4 text-white">
            <Image
              alt=""
              className="size-10 rounded-full bg-white/15 object-contain p-1"
              height={40}
              src="/assets/ai/flying-mascot.webp"
              width={40}
            />
            <div>
              <p className="text-sm font-bold">{chatWidget.agent}</p>
              <p className="flex items-center gap-1.5 text-xs text-white/80">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-400" />
                AI Assistant · Online
              </p>
            </div>
            <button
              aria-label="Close chat"
              className="ml-auto rounded-lg p-1.5 transition hover:bg-white/15"
              onClick={() => setOpen(false)}
              type="button"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>

          <div className="max-h-[46vh] space-y-3 overflow-y-auto bg-ink-50/60 p-4">
            {messages.map((message, index) => (
              <div
                className={cn("flex", message.from === "user" ? "justify-end" : "justify-start")}
                key={`${message.from}-${index}`}
              >
                <p
                  className={cn(
                    "max-w-[85%] rounded-2xl p-3 text-sm leading-6",
                    message.from === "user"
                      ? "rounded-tr-sm bg-brand-600 text-white"
                      : "rounded-tl-sm bg-white text-ink-700 shadow-line"
                  )}
                >
                  {message.text}
                </p>
              </div>
            ))}

            <div className="flex flex-wrap gap-2 pt-1">
              {chatWidget.quickReplies.map((reply) => (
                <Link
                  className="rounded-full border border-brand-200 bg-white px-3 py-1.5 text-xs font-semibold text-brand-700 transition hover:bg-brand-50"
                  href={reply.href}
                  key={reply.label}
                >
                  {reply.label}
                </Link>
              ))}
            </div>
          </div>

          <form className="flex items-center gap-2 border-t border-ink-100 p-3" onSubmit={send}>
            <input
              aria-label="Message"
              className="min-w-0 flex-1 rounded-full border border-ink-200 px-4 py-2 text-sm outline-none transition focus:border-brand-400"
              onChange={(event) => setDraft(event.target.value)}
              placeholder={chatWidget.placeholder}
              value={draft}
            />
            <button
              aria-label="Send message"
              className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-600 text-white transition hover:bg-brand-700"
              type="submit"
            >
              <Send aria-hidden="true" className="size-4" />
            </button>
          </form>
        </div>
      ) : null}

      <button
        aria-label={open ? "Close chat" : "Chat with Aimi"}
        className="relative grid size-14 place-items-center rounded-full bg-brand-600 text-white shadow-glow transition hover:bg-brand-700"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        {open ? (
          <X aria-hidden="true" className="size-6" />
        ) : (
          <>
            <span aria-hidden="true" className="absolute inset-0 -z-10 animate-pulse-ring rounded-full bg-brand-500" />
            <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-rose-500 text-[11px] font-bold">
              1
            </span>
            <MessageSquare aria-hidden="true" className="size-6" />
          </>
        )}
      </button>
    </div>
  );
}
