"use client";

import { useEffect, useRef, useState } from "react";

interface ChatMessage {
  id: string;
  body: string;
  createdAt: string;
  sender: { id: string; name: string; role: string };
}

export default function ChatBox({
  courseId,
  currentUserId,
}: {
  courseId: string;
  currentUserId: string;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const lastTs = useRef<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Poll for new messages every 4s. (Swap for Socket.IO — see server/socket-server.ts.)
  useEffect(() => {
    let active = true;
    async function poll() {
      const url = new URL("/api/chat", window.location.origin);
      url.searchParams.set("courseId", courseId);
      if (lastTs.current) url.searchParams.set("after", lastTs.current);
      try {
        const res = await fetch(url.toString());
        if (!res.ok) return;
        const data = await res.json();
        if (active && data.messages?.length) {
          setMessages((prev) => [...prev, ...data.messages]);
          lastTs.current = data.messages[data.messages.length - 1].createdAt;
        }
      } catch {
        /* ignore transient errors */
      }
    }
    poll();
    const id = setInterval(poll, 4000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, [courseId]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    setSending(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId, body: text }),
      });
      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [...prev, data.message]);
        lastTs.current = data.message.createdAt;
        setText("");
      }
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="flex h-80 flex-col">
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto pr-1">
        {messages.length === 0 ? (
          <p className="text-sm text-slate-400">No messages yet. Say hello!</p>
        ) : (
          messages.map((m) => {
            const mine = m.sender.id === currentUserId;
            return (
              <div key={m.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[75%] rounded-2xl px-3 py-2 text-sm ${
                    mine ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-800"
                  }`}
                >
                  {!mine && (
                    <p className="mb-0.5 text-xs font-semibold opacity-80">
                      {m.sender.name}
                    </p>
                  )}
                  {m.body}
                </div>
              </div>
            );
          })
        )}
      </div>
      <form onSubmit={send} className="mt-3 flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message…"
          className="input"
        />
        <button type="submit" disabled={sending} className="btn-primary">
          Send
        </button>
      </form>
    </div>
  );
}
