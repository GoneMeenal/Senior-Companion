import { Routes, Route } from "react-router-dom";

import Splash from "./pages/Splash";
import Home from "./pages/Home";
import Appointment from "./pages/Appointment";
import GovernmentSchemes from "./pages/GovernmentSchemes";
import FamilyConnect from "./pages/FamilyConnect";
import SOS from "./pages/SOS";
import AICompanion from "./pages/AICompanion";
import Profile from "./pages/Profile";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/home" element={<Home />} />
      <Route path="/appointment" element={<Appointment />} />
      <Route path="/schemes" element={<GovernmentSchemes />} />
      <Route path="/family" element={<FamilyConnect />} />
      <Route path="/sos" element={<SOS />} />
      <Route path="/ai" element={<AICompanion />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}

export default App;