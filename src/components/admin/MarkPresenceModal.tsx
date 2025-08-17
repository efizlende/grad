import React, { useState } from "react";
import { Guest } from "../../types/Guests";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import QrReader from "react-qr-reader";

type Props = {
  guest: Guest;
  show: boolean;
  onClose: () => void;
  onUpdate: (guestId: string) => void;
   modeOnlyScanner?: boolean; // ✅ Adicionado para controle de modo
};

export const MarkPresenceModal: React.FC<Props> = ({ guest, show, onClose, onUpdate }) => {
  const [mode, setMode] = useState<"manual" | "scanner">("manual");
  const [loading, setLoading] = useState(false);

  if (!show) return null;

  const markPresence = async (guestId: string) => {
    try {
      setLoading(true);
      // ✅ Aqui chamaria API ou supabase para atualizar guest_status
      // Exemplo com fetch:
      // await fetch(`/api/mark-presence/${guestId}`, { method: "POST" });

      // Simulação de sucesso
      await new Promise((r) => setTimeout(r, 800));

      toast.success("✅ Presença marcada com sucesso!");
      onUpdate(guestId);
    } catch (err) {
      console.error(err);
      toast.error("❌ Falha ao marcar presença.");
    } finally {
      setLoading(false);
    }
  };

  const handleScan = (data: string | null) => {
    if (data) {
      // O QR code deve conter o guestId ou código do convite
      // Aqui podemos extrair o id do link ou usar direto
      const url = new URL(data);
      const guestCode = url.searchParams.get("codigo") || guest.id;
      markPresence(guestCode);
    }
  };

  const handleError = (err: any) => {
    console.error(err);
    toast.error("Erro ao acessar a câmera.");
  };

  return (
    <>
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
            minWidth: "300px",
            maxWidth: "90%",
            position: "relative",
          }}
        >
          <button
            onClick={onClose}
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

          <h4 className="mb-3">Marcar Presença: {guest.full_name}</h4>

        

          {mode === "manual" && (
            <div className="d-flex flex-column gap-2">
              <button
                className="btn btn-success"
                disabled={loading}
                onClick={() => markPresence(guest.id)}
              >
                {loading ? "Marcando..." : "Marcar Presença"}
              </button>
            </div>
          )}

          {mode === "scanner" && (
            <div className="d-flex flex-column align-items-center">
              <QrReader
                delay={300}
                onError={handleError}
                onScan={handleScan}
                style={{ width: "100%" }}
              />
              <small className="text-muted mt-2">Aponte a câmera para o QR Code do convidado</small>
            </div>
          )}
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};
