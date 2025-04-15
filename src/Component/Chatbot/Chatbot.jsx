import { useState } from "react";
import { IoSend } from "react-icons/io5";
import { IoChatbubbles } from "react-icons/io5";

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi there! How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim() === "") return;
    setMessages([...messages, { sender: "user", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Thanks! We'll get back to you soon." },
      ]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-15 right-4 z-50">
      {isOpen ? (
        <div className="w-80 bg-white rounded-2xl shadow-lg border border-gray-200">
          <div className="bg-blue-600 text-white px-4 py-2 rounded-t-2xl flex justify-between items-center">
            <span>Chat with us</span>
            <button onClick={() => setIsOpen(false)}>✕</button>
          </div>
          <div className="p-4 h-64 overflow-y-auto space-y-2 text-sm">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`px-3 py-2 rounded-xl max-w-xs ${
                    msg.sender === "user"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center border-t px-2 py-1">
            <input
              type="text"
              className="flex-1 px-2 py-1 outline-none text-sm"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
              onClick={handleSend}
              className="text-blue-600 hover:text-blue-800 p-1"
            >
              <IoSend size={20} />
            </button>
          </div>
        </div>
      ) : (
        <button
        onClick={() => setIsOpen(true)}
        className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg text-3xl flex items-center justify-center"
      >
        <IoChatbubbles />
      </button>
    )}
    </div>
  );
};

export default ChatWidget;