import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCalendarAlt,
  FaRobot,
  FaUsers,
  FaHandHoldingMedical,
  FaExclamationTriangle,
} from "react-icons/fa";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import HeroCard from "../components/HeroCard";
import VoiceButton from "../components/VoiceButton";
import BigButton from "../components/BigButton";

const Home = () => {
  const navigate = useNavigate();
  const [listening, setListening] = useState(false);

  const buttons = [
    {
      icon: FaCalendarAlt,
      title: "Book Appointment",
      subtitle: "Schedule a hospital visit",
      color: "#2563EB",
      path: "/appointment",
    },
    {
      icon: FaRobot,
      title: "AI Companion",
      subtitle: "Talk with your AI assistant",
      color: "#8B5CF6",
      path: "/ai",
    },
    {
      icon: FaUsers,
      title: "Family Connect",
      subtitle: "Stay connected with loved ones",
      color: "#22C55E",
      path: "/family",
    },
    {
      icon: FaHandHoldingMedical,
      title: "Government Schemes",
      subtitle: "Explore available benefits",
      color: "#F59E0B",
      path: "/schemes",
    },
    {
      icon: FaExclamationTriangle,
      title: "Emergency SOS",
      subtitle: "Get emergency help immediately",
      color: "#EF4444",
      path: "/sos",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-8 pb-32">
        <div className="space-y-8">
          <HeroCard
            greeting="Good Morning"
            name="Lakshmi Garu ❤️"
            subtitle="How can I help you today?"
          />

          <div className="flex justify-center">
            <VoiceButton
              listening={listening}
              onClick={() => setListening(!listening)}
            />
          </div>

          <div className="grid grid-cols-1 gap-5">
            {buttons.map((btn) => (
              <BigButton
                key={btn.title}
                icon={btn.icon}
                title={btn.title}
                subtitle={btn.subtitle}
                color={btn.color}
                onClick={() => navigate(btn.path)}
              />
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <Navbar />
    </div>
  );
};

export default Home;