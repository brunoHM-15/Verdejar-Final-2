import { Routes, Route } from "react-router-dom";

import Home from "./features/Home";
import About from "./features/About";
import Login from "./features/Login";
import MainAudience from "./features/Main-audience";
import ProfileMatch from "./features/Profile-match";
import RegisterForm from "./features/Create-Account";
import Contact from "./features/Contact";

// 👉 IMPORTAR A CALCULADORA
import Calculadora from "./pages/Calculadora";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/fale-conosco" element={<Contact />} />
      <Route path="/sobre" element={<About />} />
      <Route path="/login" element={<Login />} />
      <Route path="/publico-alvo" element={<MainAudience />} />
      <Route path="/forms" element={<ProfileMatch />} />
      <Route path="/criar-conta" element={<RegisterForm />} />

      {/* 👉 ROTA DA CALCULADORA */}
      <Route path="/calculadora" element={<Calculadora />} />
    </Routes>
  );
}

export default AppRoutes;

