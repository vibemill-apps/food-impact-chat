"use client";

import { useEffect, useRef, useState } from "react";
import { initialMessages, systemPrompt } from "../lib/data";
import ChatBubble from "../lib/components/ChatBubble";
import TypingIndicator from "../lib/components/TypingIndicator";
import SuggestedPrompts from "../lib/components/SuggestedPrompts";

export default function Home() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://js.puter.com/v2/";
    script.onload = () => setReady(true);
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;
    const userMsg = { role: "user" as const, content: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const history = messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));
      history.push(userMsg);

      const reply = await (window as any).puter.ai.chat(
        JSON.stringify([
          { role: "system", content: systemPrompt },
          ...history,
        ])
      );

      const assistantMsg = {
        role: "assistant" as const,
        content: reply?.message?.content || "Sorry, I didn't quite catch that. Could you rephrase?",
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant" as const, content: "Sorry, something went wrong. Try again." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const clearChat = () => {
    setMessages(initialMessages);
  };

  return (
    <div className="flex flex-col h-screen max-w-2xl mx-auto bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <header className="flex items-center gap-3 px-5 py-4 border-b border-green-200 bg-white/80 backdrop-blur-sm">
        <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white text-lg font-bold">
          ♻️
        </div>
        <div className="flex-1">
          <h1 className="text-lg font-semibold text-gray-800">SustainaChat</h1>
          <p className="text-sm text-gray-500">Your food waste &amp; climate buddy</p>
        </div>
        <button
          onClick={clearChat}
          className="text-sm text-green-600 hover:text-green-800 transition"
        >
          New chat
        </button>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((msg, idx) => (
          <ChatBubble key={idx} role={msg.role} content={msg.content} />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={endRef} />
      </div>

      {/* Suggested prompts */}
      <div className="px-4 pb-2">
        <SuggestedPrompts onSelect={sendMessage} />
      </div>

      {/* Input bar */}
      <div className="px-4 pb-4">
        <div className="flex items-center gap-2 bg-white border border-green-300 rounded-full px-4 py-2 shadow-sm">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="What did you eat or throw away?"
            className="flex-1 outline-none bg-transparent text-sm text-gray-700 placeholder-gray-400"
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={isLoading || !input.trim()}
            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white px-3 py-1.5 rounded-full text-sm transition"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
