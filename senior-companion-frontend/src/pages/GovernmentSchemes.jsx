import {
  FaHandHoldingMedical,
  FaCoins,
  FaHeartbeat,
} from "react-icons/fa";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import SchemeCard from "../components/SchemeCard";

const schemes = [
  {
    icon: FaHandHoldingMedical,
    title: "Ayushman Bharat",
    description:
      "Health coverage up to ₹5 lakh per family per year for secondary and tertiary care.",
    buttonText: "Learn More",
    link: "https://pmjay.gov.in",
  },
  {
    icon: FaCoins,
    title: "Senior Citizen Pension",
    description:
      "Monthly financial assistance for eligible senior citizens above 60 years of age.",
    buttonText: "Learn More",
    link: "https://nsap.nic.in",
  },
  {
    icon: FaHeartbeat,
    title: "PM Jan Arogya Yojana",
    description:
      "Cashless and paperless healthcare services for eligible beneficiary families.",
    buttonText: "Learn More",
    link: "https://pmjay.gov.in",
  },
];

const GovernmentSchemes = () => {
  const openScheme = (link) => {
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Header />

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-8 pb-32">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Government Schemes
          </h1>

          <p className="mt-2 text-lg text-gray-600">
            Explore healthcare and financial support schemes available for senior citizens.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {schemes.map((scheme) => (
            <SchemeCard
              key={scheme.title}
              icon={scheme.icon}
              title={scheme.title}
              description={scheme.description}
              buttonText={scheme.buttonText}
              onClick={() => openScheme(scheme.link)}
            />
          ))}
        </div>
      </main>

      <Footer />
      <Navbar />
    </div>
  );
};

export default GovernmentSchemes;