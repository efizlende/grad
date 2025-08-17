// src/layouts/admin/Navbar.tsx
import '../../styles/Navbar.css'; // CSS para responsividade
import { supabase } from "../../services/supabaseClient";
import { useNavigate } from "react-router-dom";
import { colors } from "../../lib/colors";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin");
  };

  return (
    <nav className="navbar navbar-light bg-white shadow-sm px-3 d-flex justify-content-between align-items-center">
      <span
        className="navbar-brand mb-0 h1 navbar-title"
        style={{ color: colors.primary }} // cor violeta
      >
        Sistema de Convites
      </span>
      <button
        className="btn btn-outline-danger btn-sm d-none d-md-block"
        onClick={handleLogout}
      >
        Sair
      </button>
    </nav>
  );
}
