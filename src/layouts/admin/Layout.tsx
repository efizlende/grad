// src/layouts/admin/Layout.tsx
import { ReactNode } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../../components/admin/Sidebar";
import Navbar from "../../components/admin/Navbar";
import Footer from "../../components/Footer";

interface LayoutProps {
  children?: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="d-flex flex-column flex-md-row" style={{ height: "100vh" }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Conteúdo */}
      <div className="flex-grow-1 d-flex flex-column" style={{ marginLeft: "0" }}>
        <Navbar />
        <main className="p-4 overflow-auto flex-grow-1">
          <Outlet />
        </main>
        <Footer/>
      </div>
    </div>
  );
}
