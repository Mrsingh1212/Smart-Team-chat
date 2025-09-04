import { Link } from "react-router-dom";
import { chats } from "../data/chats";
import { PlusCircle } from "lucide-react";

export default function ChatList() {
    return (
        <div>
            <h2 className="text-3xl font-extrabold mb-6 bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent pl-4">
                Chats
            </h2>

            <div className="h-96 overflow-y-auto pr-2 custom-scroll">
                <div className="space-y-3">
                    {chats.map((chat) => (
                        <Link key={chat.id} to={`/chat/${chat.id}`}>
                            <div className="p-4 bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-2xl shadow hover:shadow-md transition hover:scale-[1.01] m-2">
                                <h3 className="font-semibold text-slate-800">{chat.name}</h3>
                                <p className="text-sm text-slate-600 truncate">{chat.lastMessage}</p>
                                <span className="text-xs text-slate-400 font-mono">{chat.time}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>




            <div className="flex m-2.5">
                <Link to="/new">
                    <button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-400 text-white px-4 py-2 rounded-2xl shadow hover:shadow-blue-300/40 transition hover:scale-105">
                        <PlusCircle size={18} /> New Chat
                    </button>
                </Link>
            </div>
        </div>
    );
}
