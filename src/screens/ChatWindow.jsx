import { useParams, Link } from "react-router-dom";
import { chats } from "../data/chats";
import { ArrowLeft, Sparkles } from "lucide-react";

export default function ChatWindow() {
  const { id } = useParams();
  const chat = chats.find((c) => c.id === parseInt(id));

  const dummyMessages = (chatName) => [
    { from: chatName, text: "Hey, how are you?" },
    { from: "Me", text: "I’m good, working on the project!" },
    { from: chatName, text: "Nice! Excited to see it." },
  ];

  const messages = dummyMessages(chat?.name);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <Link to="/" className="text-blue-600 hover:underline flex items-center gap-1">
          <ArrowLeft size={18} /> Back
        </Link>
        <h2 className="text-xl font-bold text-slate-800">{chat?.name}</h2>
      </div>

      {/* Chat Window */}
      <div className="p-4 h-64 overflow-y-auto rounded-2xl shadow bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`mb-3 flex ${msg.from === "Me" ? "justify-end" : "justify-start"}`}
          >
            <span
              className={`px-3 py-2 rounded-xl max-w-xs text-sm shadow ${
                msg.from === "Me"
                  ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white"
                  : "bg-slate-100 text-slate-800"
              }`}
            >
              <span className="font-semibold">{msg.from}: </span>
              {msg.text}
            </span>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="mt-4 flex gap-3">
        <button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-400 text-white px-4 py-2 rounded-2xl shadow hover:scale-105 hover:shadow-blue-300/40 transition">
          <Sparkles size={16} /> Summarize Thread
        </button>
        <button className="flex items-center gap-2 bg-gradient-to-r from-slate-600 to-slate-500 text-white px-4 py-2 rounded-2xl shadow hover:scale-105 hover:shadow-slate-400/40 transition">
          <Sparkles size={16} /> Smart Reply
        </button>
      </div>

      {/* AI Output */}
      <div className="p-4 mt-6 rounded-2xl bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 shadow">
        <p className="text-sm text-slate-800">
          <span className="font-semibold text-blue-600">AI Summary:</span>{" "}
          {chat?.name} asked how you are, you said working on project.
        </p>
        <p className="text-sm text-slate-800 mt-2">
          <span className="font-semibold text-slate-600">AI Smart Reply:</span>{" "}
          “Yes, I’ll share an update later today.”
        </p>
      </div>
    </div>
  );
}
