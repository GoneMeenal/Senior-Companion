import { useState, useRef, useEffect } from "react";
import { FaRobot } from "react-icons/fa";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import VoiceButton from "../components/VoiceButton";
import { askAI } from "../services/api";

const DUMMY_RESPONSES = [
  "I'm here to help you with anything you need.",
  "That sounds important. Would you like me to remind you later?",
  "Please remember to take your medicines on time.",
  "I've noted that down for you.",
  "Take care of yourself. I'm always here whenever you need me.",
];

const AICompanion = () => {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello! I'm your AI Companion. How can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await askAI(userMessage.text);

      const aiReply =
        response?.reply ||
        DUMMY_RESPONSES[
          Math.floor(Math.random() * DUMMY_RESPONSES.length)
        ];

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: aiReply,
        },
      ]);
    } catch {
      const fallback =
        DUMMY_RESPONSES[
          Math.floor(Math.random() * DUMMY_RESPONSES.length)
        ];

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: fallback,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-4xl mx-auto px-6 py-8 pb-32">

        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center">
            <FaRobot className="text-purple-600 text-2xl" />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              AI Companion
            </h1>

            <p className="text-lg text-gray-600">
              Chat with your personal healthcare assistant.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 h-[500px] overflow-y-auto space-y-4">

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`max-w-[80%] px-5 py-3 rounded-2xl text-lg ${
                msg.sender === "user"
                  ? "ml-auto bg-[#2563EB] text-white"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {msg.text}
            </div>
          ))}

          {loading && (
            <div className="bg-gray-100 px-5 py-3 rounded-2xl w-fit text-gray-500">
              Typing...
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="mt-6 flex gap-4">
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 rounded-2xl border border-gray-300 p-4 text-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
          />

          <button
            onClick={handleSend}
            className="bg-[#2563EB] hover:bg-blue-700 text-white px-8 rounded-2xl text-lg font-bold"
          >
            Send
          </button>
        </div>

        <div className="flex justify-center mt-8">
          <VoiceButton
            listening={listening}
            onClick={() => setListening(!listening)}
          />
        </div>

      </main>

      <Footer />
      <Navbar />
    </div>
  );
};

export default AICompanion;