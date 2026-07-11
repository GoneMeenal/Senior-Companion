import { FaUserCircle, FaEdit } from "react-icons/fa";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const profileData = {
  name: "Lakshmi Devi",
  age: 68,
  bloodGroup: "B+",
  emergencyContact: "+91 12345 67890",
  medicalConditions: "Hypertension, Type 2 Diabetes",
};

const InfoRow = ({ label, value }) => (
  <div className="border-b border-gray-200 py-4 last:border-b-0">
    <p className="text-sm text-gray-500 font-medium">
      {label}
    </p>

    <p className="text-lg font-semibold text-gray-900 mt-1">
      {value}
    </p>
  </div>
);

const Profile = () => {
  const handleEdit = () => {
    alert("Edit Profile feature coming soon!");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Header />

      <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-8 pb-32">

        <div className="bg-white rounded-3xl shadow-lg p-8">

          <div className="flex flex-col items-center mb-8">

            <FaUserCircle className="text-[#2563EB] text-8xl mb-4" />

            <h1 className="text-3xl font-bold text-gray-900">
              {profileData.name}
            </h1>

            <p className="text-lg text-gray-500">
              Senior Citizen Profile
            </p>

          </div>

          <InfoRow label="Name" value={profileData.name} />
          <InfoRow label="Age" value={profileData.age} />
          <InfoRow label="Blood Group" value={profileData.bloodGroup} />
          <InfoRow
            label="Emergency Contact"
            value={profileData.emergencyContact}
          />
          <InfoRow
            label="Medical Conditions"
            value={profileData.medicalConditions}
          />

          <button
            onClick={handleEdit}
            className="mt-8 w-full bg-[#2563EB] hover:bg-blue-700 text-white text-xl font-bold py-4 rounded-2xl flex items-center justify-center gap-3 transition"
          >
            <FaEdit />
            Edit Profile
          </button>

        </div>

      </main>

      <Footer />
      <Navbar />
    </div>
  );
};

export default Profile;