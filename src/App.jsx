import { Routes, Route, Outlet } from "react-router-dom";
import ChatList from "./screens/chatList";
import ChatWindow from "./screens/ChatWindow";
import NewChat from "./screens/Newchat";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-200 via-slate-100 to-blue-100 font-['Playfair_Display']">
      <header className="mb-6 text-center">
        <h1
          className="text-3xl font-bold bg-gradient-to-r from-blue-900 via-gray-800 to-blue-600 bg-[length:200%_200%] bg-clip-text text-transparent"
          style={{
            animation: "gradientShift 5s ease infinite",
            backgroundImage: "linear-gradient(270deg,#3b82f6,#a855f7,#ec4899)",
            backgroundSize: "200% 200%",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          Smart Team Chat
        </h1>


      </header>
      <div className="max-w-3xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<ChatList />} />
          <Route path="/chat/:id" element={<ChatWindow />} />
          <Route path="/new" element={<NewChat />} />
        </Routes>
      </div>
      <Outlet />
    </div>
  );
}

export default App;
