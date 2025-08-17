import React, { useState } from "react";
import { colors } from "../../lib/colors";
import { useGenerateInvitation } from "../../hooks/guest/useGenerateInvitation";

type Props = {
  template_image: string;
};

export const GenerateInvitationForm: React.FC<Props> = ({ template_image }) => {
  const [full_name, setFullName] = useState("");
  const [phone_number, setPhoneNumber] = useState("");
  const [error, setError] = useState<string | null>(null);

  const { loading, generatedInvitation, generateInvitation } = useGenerateInvitation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!full_name.trim() || !phone_number.trim()) {
      setError("Preencha todos os campos antes de gerar o convite.");
      return;
    }

    try {
      await generateInvitation(full_name, phone_number, template_image);
    } catch (err) {
      setError("Erro ao gerar o convite. Tente novamente.");
    }
  };

  const handleDownload = async (url: string) => {
  if (!url) return;

  try {
    // 1️⃣ Buscar o arquivo como blob
    const response = await fetch(url);
    if (!response.ok) throw new Error("Erro ao baixar a imagem");

    const blob = await response.blob();

    // 2️⃣ Criar URL temporária para download
    const blobUrl = window.URL.createObjectURL(blob);

    // 3️⃣ Criar link e disparar download
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = `${full_name}_convite.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // 4️⃣ Liberar URL temporária
    window.URL.revokeObjectURL(blobUrl);
  } catch (err) {
    console.error("Erro ao baixar a imagem:", err);
  }
};

  return (
    
    <div style={{ padding: "1rem", background: colors.background, borderRadius: "12px" }}>
        {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Nome do Convidado</label>
          <input
            className="form-control"
            value={full_name}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Digite o nome completo"
          />
        </div>
        <div className="mb-3">
          <label>Telefone</label>
          <input
            className="form-control"
            value={phone_number}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="Digite o telefone"
          />
        </div>
        {error && <div className="alert alert-danger">{error}</div>}
        <button
          type="submit"
          className="btn"
          style={{ background: colors.primary, color: "#fff" }}
          disabled={loading}
        >
          {loading ? "Gerando..." : "Gerar Convite"}
        </button>
      </form>

      {generatedInvitation?.invitation?.invitation_image && (
        <div style={{ marginTop: "1rem", textAlign: "center" }}>
          <h5>Convite Gerado:</h5>
          <img
            src={generatedInvitation.invitation.invitation_image}
            alt="Convite Gerado"
            width={200}
            style={{ borderRadius: "8px", border: "1px solid #ddd" }}
          />
          <div style={{ marginTop: "0.5rem" }}>
            <button
              className="btn btn-sm btn-primary"
              onClick={() => handleDownload(generatedInvitation.invitation.invitation_image)}
            >
              Baixar Convite
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
