import { BrowserRouter, Routes, Route } from "react-router-dom";
import ChooseRole from "../pages/ChooseRole";
import RegisterCompany from "../pages/RegisterCompany";
import RegisterCandidate from "../pages/RegisterCandidate";
import Dashboard from "../pages/Dashboard";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ChooseRole />} />
        <Route path="/register/company" element={<RegisterCompany />} />
        <Route path="/register/candidate" element={<RegisterCandidate />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;