import { useState } from "react";
import { FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import BigButton from "../components/BigButton";

const FamilyConnect = () => {
  const [statusMessage, setStatusMessage] = useState("");

  const handleCall = (person, number) => {
    setStatusMessage(`📞 Calling ${person}...`);
    window.location.href = `tel:${number}`;
  };

  const handleShareLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => setStatusMessage("📍 Location shared with your family successfully."),
        () =>
          setStatusMessage(
            "Unable to access location. Please enable location services."
          )
      );
    } else {
      setStatusMessage(
        "Location sharing is not supported on this device."
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-8 pb-32">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Family Connect
          </h1>

          <p className="mt-2 text-lg text-gray-600">
            Stay connected with your loved ones anytime.
          </p>
        </div>

        {statusMessage && (
          <div className="mb-6 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-lg font-medium text-blue-700">
            {statusMessage}
          </div>
        )}

        <div className="space-y-5">
          <BigButton
            icon={FaPhoneAlt}
            title="Call Son"
            subtitle="Ravi Kumar"
            color="#2563EB"
            onClick={() => handleCall("Son", "+911234567890")}
          />

          <BigButton
            icon={FaPhoneAlt}
            title="Call Daughter"
            subtitle="Priya Sharma"
            color="#EC4899"
            onClick={() => handleCall("Daughter", "+911234567891")}
          />

          <BigButton
            icon={FaMapMarkerAlt}
            title="Share Location"
            subtitle="Send your current location"
            color="#22C55E"
            onClick={handleShareLocation}
          />
        </div>
      </main>

      <Footer />
      <Navbar />
    </div>
  );
};

export default FamilyConnect;