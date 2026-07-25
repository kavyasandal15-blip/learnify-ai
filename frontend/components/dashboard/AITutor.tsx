"use client";
import { supabase } from "@/lib/supabase";
import { useParams } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { Bot, Send, User, Trash2, Volume2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  text: string;
}

export default function AITutor() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "👋 Hi! I'm your AI Tutor. Ask me anything about your uploaded course.",
    },
  ]);

  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  const bottomRef = useRef<HTMLDivElement>(null);
  function speak(text: string) {
  if (typeof window === "undefined") return;

  // Stop any speech already playing
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  utterance.rate = 1;
  utterance.pitch = 1;
  utterance.volume = 1;

  // Try to use an English voice if available
  const voices = window.speechSynthesis.getVoices();
  const englishVoice = voices.find((voice) =>
    voice.lang.startsWith("en")
  );

  if (englishVoice) {
    utterance.voice = englishVoice;
  }

  window.speechSynthesis.speak(utterance);
}

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  async function sendMessage() {
    if (!question.trim()) return;

    const userMessage = question;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: userMessage,
      },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const {
  data: { user },
} = await supabase.auth.getUser();

console.log("id:", id);
console.log("user_id:", user?.id);
console.log("course_id:", id);

const response = await fetch("http://127.0.0.1:8000/chat/", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    question: userMessage,
    user_id: user?.id,
    course_id: Number(id),
  }),
});

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.answer,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "❌ Unable to contact AI Tutor.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-10 rounded-3xl border border-slate-200 bg-white shadow-xl overflow-hidden">

      {/* Header */}
      <div className="flex items-center justify-between bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-4 text-white">
        <div className="flex items-center gap-3">
          <Bot size={28} />
          <div>
            <h2 className="text-xl font-bold">AI Tutor</h2>
            <p className="text-sm text-indigo-100">
              Ask questions about your uploaded course
            </p>
          </div>
        </div>

        <button
          onClick={() =>
            setMessages([
              {
                role: "assistant",
                text: "👋 Chat cleared. Ask me anything!",
              },
            ])
          }
          className="rounded-lg p-2 hover:bg-white/20 transition"
        >
          <Trash2 size={20} />
        </button>
      </div>

      {/* Chat Area */}
      <div className="h-[400px] overflow-y-auto bg-slate-50 p-6 space-y-5">

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-5 py-4 shadow ${
                msg.role === "user"
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-slate-800 border"
              }`}
            >
              <div className="mb-2 flex items-center gap-2 font-semibold">
                {msg.role === "assistant" ? (
                  <>
                    <Bot size={18} />
                    AI Tutor
                  </>
                ) : (
                  <>
                    <User size={18} />
                    You
                  </>
                )}
              </div>

              <p className="leading-7 whitespace-pre-wrap">
  {msg.text}
</p>

{msg.role === "assistant" && (
  <button
    onClick={() => speak(msg.text)}
    className="mt-3 flex items-center gap-2 rounded-lg bg-indigo-50 px-3 py-2 text-sm text-indigo-700 transition hover:bg-indigo-100"
  >
    <Volume2 size={16} />
    Listen
  </button>
)}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex">
            <div className="rounded-2xl border bg-white px-5 py-4 shadow">
              <div className="flex gap-2">
                <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-600"></span>
                <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-600 [animation-delay:150ms]"></span>
                <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-600 [animation-delay:300ms]"></span>
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef}></div>
      </div>

      {/* Input */}
      <div className="border-t bg-white p-4">
        <div className="flex gap-3">

          <input
            type="text"
            value={question}
            placeholder="Ask anything about your course..."
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
            className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
          />

          <button
            onClick={sendMessage}
            disabled={loading}
            className="rounded-xl bg-indigo-600 p-4 text-white transition hover:bg-indigo-700 disabled:opacity-50"
          >
            <Send size={20} />
          </button>

        </div>
      </div>
    </div>
  );
}