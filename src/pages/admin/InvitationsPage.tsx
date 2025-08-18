// src/pages/admin/InvitationsPage.tsx
import React, { useState } from "react";
import { colors } from "../../lib/colors";
import { useInvitations } from "../../hooks/guest/useFetchInvitations";
import { InvitationsTable } from "../../components/admin/InvitationsTable";
import { GenerateInvitationForm } from "../../components/admin/GenerateInvitationForm";

export default function InvitationsPage() {
  const { invitations, loading, filter, setFilter, fetchInvitations } = useInvitations();
  const [showForm, setShowForm] = useState(false);
  const template_image = "https://wkvbntrlxykwedbxvgjw.supabase.co/storage/v1/object/public/invitations/convite1.png"; // URL da imagem base do convite

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilter({ ...filter, [e.target.name]: e.target.value });
  };

  return (
    <div className="container py-4">
      <h2 style={{ color: colors.primary, marginBottom: "1.5rem" }}>Convites</h2>

      <div className="row mb-3">
        <div className="col-md-6 mb-2">
         <input
            type="text"
            name="code"
            value={filter.code}
            onChange={(e) => setFilter({ code: e.target.value })}
            className="form-control"
            placeholder="Pesquisar pelo código do convite"
          />
        </div>
        <div className="col-md-3 mb-2">
          <button
            className="btn"
            style={{ backgroundColor: colors.primary, color: "white", width: "100%" }}
            onClick={fetchInvitations}
          >
            Filtrar
          </button>
        </div>
        <div className="col-md-3 mb-2">
          <button
            className="btn"
            style={{ backgroundColor: colors.accent, color: colors.textPrimary, width: "100%" }}
            onClick={() => setShowForm(true)}
          >
            Gerar Convite
          </button>
        </div>
      </div>

      <InvitationsTable invitations={invitations} loading={loading} />

      {showForm && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "2rem",
              borderRadius: "12px",
              minWidth: "400px",
              maxWidth: "90%",
              position: "relative",
            }}
          >
            <button
              onClick={() => setShowForm(false)}
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                background: "transparent",
                border: "none",
                fontSize: "1.2rem",
                cursor: "pointer",
              }}
            >
              &times;
            </button>
            <GenerateInvitationForm template_image={template_image} />
          </div>
        </div>
      )}
    </div>
  );
}
