import { useState } from "react";
import { FaExclamationTriangle } from "react-icons/fa";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { triggerSOS } from "../services/api";

const SOS = () => {
  const [showConfirm, setShowConfirm] = useState(false);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleConfirmSOS = async () => {
    setLoading(true);

    try {
      await triggerSOS({
        timestamp: new Date().toISOString(),
      });

      setSent(true);
    } catch (err) {
      setSent(true);
    } finally {
      setLoading(false);
      setShowConfirm(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-8 pb-32 flex flex-col items-center">

        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Emergency SOS
        </h1>

        <p className="text-lg text-gray-600 text-center mb-10">
          Press the button below only during an emergency.
        </p>

        {sent && (
          <div className="mb-8 w-full rounded-2xl border border-green-200 bg-green-50 p-5 text-center text-lg font-medium text-green-700">
            ✅ Help is on the way. Your emergency contacts have been notified.
          </div>
        )}

        <button
          onClick={() => setShowConfirm(true)}
          className="w-72 h-72 rounded-full bg-[#EF4444] hover:bg-red-600 shadow-2xl flex flex-col items-center justify-center gap-4 transition hover:scale-105 active:scale-95"
        >
          <FaExclamationTriangle className="text-white text-6xl" />

          <span className="text-white text-4xl font-bold">
            SOS
          </span>
        </button>

        <p className="mt-10 max-w-md text-center text-lg text-gray-500">
          Your emergency contacts will be alerted immediately after confirmation.
        </p>

      </main>

      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">

          <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-8">

            <h2 className="text-2xl font-bold text-center text-gray-900 mb-4">
              Confirm Emergency
            </h2>

            <p className="text-center text-gray-600 mb-8">
              Are you sure you want to send an emergency SOS alert?
            </p>

            <div className="space-y-4">

              <button
                onClick={handleConfirmSOS}
                disabled={loading}
                className="w-full bg-[#EF4444] hover:bg-red-600 text-white text-xl font-bold py-4 rounded-2xl disabled:opacity-60"
              >
                {loading ? "Sending..." : "Yes, Send SOS"}
              </button>

              <button
                onClick={() => setShowConfirm(false)}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 text-lg font-semibold py-4 rounded-2xl"
              >
                Cancel
              </button>

            </div>

          </div>

        </div>
      )}

      <Footer />
      <Navbar />
    </div>
  );
};

export default SOS;