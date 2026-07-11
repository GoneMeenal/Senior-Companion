import { useState } from "react";
import { FaCalendarAlt } from "react-icons/fa";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { bookAppointment } from "../services/api";

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: "",
    hospital: "",
    date: "",
    time: "",
  });

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess(false);
    setError("");

    try {
      await bookAppointment(formData);

      setSuccess(true);

      setFormData({
        name: "",
        hospital: "",
        date: "",
        time: "",
      });
    } catch (err) {
      setError("Unable to book appointment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-8 pb-32">
        <div className="bg-white rounded-3xl shadow-lg p-8">

          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
              <FaCalendarAlt className="text-[#2563EB] text-2xl" />
            </div>

            <h1 className="text-3xl font-bold text-gray-900">
              Book Appointment
            </h1>
          </div>

          {success && (
            <div className="mb-6 rounded-2xl border border-green-200 bg-green-50 p-4 text-lg font-medium text-green-700">
              ✅ Appointment booked successfully!
            </div>
          )}

          {error && (
            <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-lg font-medium text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="block mb-2 text-lg font-semibold">
                Name
              </label>

              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full rounded-2xl border border-gray-300 p-4 text-lg focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            <div>
              <label className="block mb-2 text-lg font-semibold">
                Hospital
              </label>

              <input
                type="text"
                name="hospital"
                required
                value={formData.hospital}
                onChange={handleChange}
                placeholder="Enter hospital name"
                className="w-full rounded-2xl border border-gray-300 p-4 text-lg focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            <div>
              <label className="block mb-2 text-lg font-semibold">
                Date
              </label>

              <input
                type="date"
                name="date"
                required
                value={formData.date}
                onChange={handleChange}
                className="w-full rounded-2xl border border-gray-300 p-4 text-lg focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            <div>
              <label className="block mb-2 text-lg font-semibold">
                Time
              </label>

              <input
                type="time"
                name="time"
                required
                value={formData.time}
                onChange={handleChange}
                className="w-full rounded-2xl border border-gray-300 p-4 text-lg focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-[#2563EB] py-4 text-xl font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? "Booking..." : "Book Appointment"}
            </button>

          </form>
        </div>
      </main>

      <Footer />
      <Navbar />
    </div>
  );
};

export default Appointment;