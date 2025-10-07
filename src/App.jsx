import React, { useState } from "react";
import Chatbox from './Chatbox'

export default function App() {
  const [showChatbox, setShowChatbox] = useState(false);

  return (
    <div
      className="relative h-screen w-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url('https://ik.imagekit.io/gaia/sih/new-moon-full-moon.jpg?updatedAt=1759850366537')`,
      }}
    >
      <div
        className={`absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4 transition-opacity duration-500 ${
          showChatbox ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <h1 className="mb-8 text-3xl md:text-5xl font-[orbitron] drop-shadow-lg mr-3">
          Innovating Beyond Earth,<br />
          Inspiring Within India.
        </h1>
        <button
          className="px-8 py-3 rounded-full bg-white text-black font-semibold shadow-lg hover:bg-blue-200 transition"
          onClick={() => setShowChatbox(true)}
        >
          Try
        </button>
      </div>
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white/20 backdrop-blur-lg shadow-2xl transition-transform duration-700 ease-in-out ${
          showChatbox ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ borderLeft: "1px solid rgba(255,255,255,0.15)" }}
      >
        <div className="p-5 font-semibold text-lg text-white bg-gradient-to-r from-blue-900/40 to-black/50 flex-shrink-0">
          Space Vision AI Chat
        </div>
        {/* Render actual chatbox here */}
        <Chatbox />
      </div>
    </div>
  );
}
