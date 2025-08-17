import React from "react";
import { Invitation } from "../../types/Invitation";
import { supabase } from "../../services/supabaseClient";

type Props = {
  invitations: Invitation[];
  loading: boolean;
  onDelete?: () => void; // Callback opcional para atualizar a lista após deletar
};

export const InvitationsTable: React.FC<Props> = ({ invitations, loading, onDelete }) => {
  if (loading) return <p>Carregando...</p>;

  const handleDownload = async (url: string, name: string) => {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Erro ao baixar a imagem");

      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `${name}_convite.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error("Erro ao baixar a imagem:", err);
    }
  };

  const handleDelete = async (invitationId: string, userId: string) => {
    if (!window.confirm("Tem certeza que deseja apagar este convite?")) return;

    try {
      // Apagar convite
      const { error: invError } = await supabase
        .from("invitations")
        .delete()
        .eq("id", invitationId);
      if (invError) throw invError;

      // Apagar usuário do convite
      const { error: userError } = await supabase
        .from("users")
        .delete()
        .eq("id", userId);
      if (userError) throw userError;

      alert("Convite apagado com sucesso!");
      if (onDelete) onDelete(); // Atualizar lista de convites
    } catch (err: any) {
      console.error("Erro ao apagar convite:", err);
      alert("Erro ao apagar o convite. Veja o console.");
    }
  };

  return (
    <table className="table table-hover">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Telefone</th>
          <th>Código</th>
          <th>Convite</th>
          <th>Criado em</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {invitations.map(inv => (
          <tr key={inv.id}>
            <td>{inv.full_name}</td>
            <td>{inv.phone_number}</td>
            <td>{inv.code}</td>
            <td>
              {inv.invitation_image ? (
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <img src={inv.invitation_image} alt="Convite" width={60} />
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => handleDownload(inv.invitation_image!, inv.full_name)}
                  >
                    Baixar
                  </button>
                </div>
              ) : (
                "-"
              )}
            </td>
            <td>{new Date(inv.created_at).toLocaleString("pt-MZ")}</td>
            <td>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => handleDelete(inv.id, inv.user_id)}
              >
                Apagar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
