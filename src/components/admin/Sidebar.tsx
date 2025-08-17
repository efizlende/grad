import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "../../styles/Sidebar.css";
import { colors } from "../../lib/colors";
import { FaTachometerAlt, FaUsers, FaEnvelope, FaSignOutAlt } from "react-icons/fa";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Fechar sidebar mobile ao clicar fora
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".mobile-sidebar") && !target.closest(".mobile-toggle")) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [open]);

  const menuItems = [
    { label: "Dashboard", path: "/admin", icon: <FaTachometerAlt /> },
    { label: "Gerir convidados", path: "/admin/guests", icon: <FaUsers /> },
    { label: "Gerir convites", path: "/admin/invitations", icon: <FaEnvelope /> },
    { label: "Sair", path: "", icon: <FaSignOutAlt /> },
  ];

  const renderLinks = (isMobile = false) =>
    menuItems.map((item) => {
      const isActive = location.pathname === item.path;
      return (
        <li key={item.path} className="nav-item mb-2">
          <Link
            className="nav-link d-flex align-items-center gap-2 p-2"
            to={item.path}
            onClick={() => isMobile && setOpen(false)}
            style={{
              color: "white",
              borderLeft: isActive ? `4px solid ${colors.accent}` : "4px solid transparent",
              fontWeight: isActive ? 600 : 400,
              backgroundColor: isActive ? "rgba(255,255,255,0.1)" : "transparent",
              borderRadius: "0 8px 8px 0",
            }}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        </li>
      );
    });

  return (
    <>
      {/* Toggle só em mobile */}
      <button
        className="btn mobile-toggle d-md-none position-fixed top-0 start-0 m-3 z-3"
        style={{ backgroundColor: colors.primary, color: "white" }}
        onClick={() => setOpen(!open)}
      >
        {open ? "✖" : "☰"}
      </button>

      {/* Desktop Sidebar */}
      <div
        className="sidebar d-none d-md-block p-3"
        style={{ backgroundColor: colors.primary, color: "white", minHeight: "100vh" }}
      >
        <h4 className="mb-4">🎓 Admin</h4>
        <ul className="nav flex-column">{renderLinks()}</ul>
      </div>

      {/* Mobile Sidebar (offcanvas) */}
      <div className={`mobile-sidebar ${open ? "open" : ""}`}>
        <div
          className="p-3 h-100"
          style={{ backgroundColor: colors.primary, color: "white" }}
        >
          <h4 className="mb-4">🎓 Admin</h4>
          <ul className="nav flex-column">{renderLinks(true)}</ul>
        </div>
      </div>
    </>
  );
}
