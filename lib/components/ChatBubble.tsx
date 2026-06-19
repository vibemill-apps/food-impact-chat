import { Message } from "../data";

export default function ChatBubble({ role, content }: Message) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? "bg-green-600 text-white rounded-br-sm"
            : "bg-gray-100 text-gray-800 rounded-bl-sm"
        }`}
      >
        {!isUser && (
          <span className="mr-2 text-base" aria-hidden="true">
            ♻️
          </span>
        )}
        {content}
      </div>
    </div>
  );
}
