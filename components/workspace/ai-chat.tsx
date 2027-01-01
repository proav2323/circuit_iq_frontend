"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { aiAnswer, aiSuggestions } from "@/lib/mock-data";

interface Message {
  role: "user" | "ai";
  text: string;
}

export function AiChat({ opening }: { opening: string }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", text: opening },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages, thinking]);

  function ask(question: string) {
    const q = question.trim();
    if (!q || thinking) return;
    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setThinking(true);
    window.setTimeout(() => {
      setMessages((m) => [...m, { role: "ai", text: aiAnswer(q) }]);
      setThinking(false);
    }, 600);
  }

  const suggestions = aiSuggestions.filter(
    (s) => !messages.some((m) => m.role === "user" && m.text === s),
  );

  return (
    <div className="flex h-full min-h-[28rem] flex-col rounded-xl border border-border/25 bg-card">
      <div className="flex items-center gap-2.5 border-b border-border/20 px-5 py-3.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Sparkles className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-semibold">CircuitIQ AI</p>
          <p className="text-[11px] text-muted-foreground">
            Knows R1, C1, the netlist and the simulation results
          </p>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-5">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                m.role === "ai"
                  ? "bg-primary/15 text-primary"
                  : "bg-secondary text-secondary-foreground"
              }`}
            >
              {m.role === "ai" ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
            </span>
            <div
              className={`max-w-[85%] rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
                m.role === "ai"
                  ? "bg-surface-low text-foreground"
                  : "bg-primary text-primary-foreground"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        {thinking && (
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Bot className="h-4 w-4" />
            </span>
            <span className="flex gap-1 rounded-xl bg-surface-low px-4 py-3">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-primary" />
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-primary [animation-delay:0.2s]" />
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-primary [animation-delay:0.4s]" />
            </span>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {suggestions.length > 0 && (
        <div className="flex flex-wrap gap-2 border-t border-border/20 px-5 py-3">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => ask(s)}
              className="rounded-full border border-border/30 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="flex items-center gap-2 border-t border-border/20 p-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about this circuit…"
          className="h-10 flex-1 rounded-lg border border-border/25 bg-input px-3 text-sm outline-none placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-ring/40"
        />
        <Button type="submit" size="icon" disabled={!input.trim() || thinking} aria-label="Send question">
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}
