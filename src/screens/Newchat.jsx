import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles } from "lucide-react";

export default function NewChat() {
  const [name, setName] = useState("");
  const [icebreaker, setIcebreaker] = useState("");

  const generateIcebreaker = () => {
    if (!name.trim()) {
      setIcebreaker("⚡ Please enter a name to generate an icebreaker!");
    } else {
      setIcebreaker(`Hi ${name}, hope you're having a great day! 🚀`);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link to="/" className="text-blue-600 hover:underline flex items-center gap-1">
          <ArrowLeft size={18} /> Back
        </Link>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
          Start New Chat
        </h2>
      </div>

      {/* Input */}
      <input
        type="text"
        placeholder="Enter participant name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border border-slate-300 p-3 rounded-2xl w-full mb-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* Button */}
      <button
        onClick={generateIcebreaker}
        className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-400 text-white px-5 py-3 rounded-2xl shadow hover:scale-105 hover:shadow-blue-300/40 transition"
      >
        <Sparkles size={18} /> Generate Icebreaker
      </button>

      {/* Output */}
      {icebreaker && (
        <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 shadow">
          <p className="text-slate-800">
            <span className="font-semibold text-blue-600">AI Icebreaker:</span>{" "}
            {icebreaker}
          </p>
        </div>
      )}
    </div>
  );
}
