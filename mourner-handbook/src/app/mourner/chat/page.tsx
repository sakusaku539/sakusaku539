"use client";
import { chatMessages } from "@/lib/data";
import { Send } from "lucide-react";

export default function ChatPage() {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-[#1E3A5F] px-5 py-3">
        <h1 className="text-white text-sm font-bold">AIチャット</h1>
        <p className="text-blue-200 text-xs">手続きや相続のご質問にお答えします</p>
      </div>

      {/* Messages */}
      <div className="flex-1 px-4 py-4 space-y-3 overflow-y-auto">
        {chatMessages.map((msg, i) => (
          <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
              msg.sender === "user"
                ? "bg-[#4A8FB8] text-white rounded-br-md"
                : "bg-white text-gray-800 border border-gray-200 rounded-bl-md shadow-sm"
            }`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="px-4 pb-1">
        <p className="text-[10px] text-gray-400 text-center">
          ※ このAIは一般的な情報提供です。個別の法律・税務相談は専門家にご確認ください。
        </p>
      </div>

      {/* Input */}
      <div className="px-4 pb-3 pt-2">
        <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2.5">
          <input
            type="text"
            placeholder="メッセージを入力..."
            className="flex-1 bg-transparent text-sm outline-none text-gray-600"
            disabled
          />
          <button className="text-[#4A8FB8]" disabled>
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
