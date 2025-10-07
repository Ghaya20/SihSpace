import React, { useState, useEffect, useRef } from "react";

export default function Chatbox() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    chatRef.current?.scrollTo(0, chatRef.current.scrollHeight);
  }, [messages, loading]);

  async function handleImageChange(e) {
    const file = e.target.files[0];
    if (file) {
      setMessages((msgs) => [
        ...msgs,
        { from: "user", type: "img", content: URL.createObjectURL(file) },
      ]);
      setLoading(true);

      const formData = new FormData();
      formData.append("image", file);

      try {
        const res = await fetch("YOUR_BACKEND_URL/analyze", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        setMessages((msgs) => [
          ...msgs,
          { from: "ai", type: "txt", content: data.reply },
        ]);
      } catch {
        setMessages((msgs) => [
          ...msgs,
          { from: "ai", type: "txt", content: "Error analyzing image." },
        ]);
      }
      setLoading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="flex flex-col h-[90%]">
      <div
        className="flex-1 overflow-y-auto px-4 py-6 space-y-6"
        ref={chatRef}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            className={
              m.from === "user" ? "flex justify-end" : "flex justify-start"
            }
          >
            <div
              className={
                m.from === "user"
                  ? "bg-green-100 rounded-lg p-2 max-w-xs"
                  : "bg-white rounded-lg p-3 max-w-xs text-gray-800 border"
              }
            >
              {m.type === "img" ? (
                <img
                  src={m.content}
                  alt="user"
                  className="w-32 rounded-md shadow"
                />
              ) : (
                m.content
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-center">
            <div className="text-blue-400 animate-pulse">Analyzing image...</div>
          </div>
        )}
      </div>
      <div className="p-4 bg-white/30 border-t border-white/10 flex items-center">
        <label className="cursor-pointer px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-800 transition-all">
          <input
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handleImageChange}
          />
          📷 Send Image
        </label>
      </div>
    </div>
  );
}
