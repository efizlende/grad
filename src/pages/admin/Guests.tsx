import { useGuests } from "../../hooks/guest/useGuests";
import { GuestsTable } from "../../components/admin/GuestsTable";
import { colors } from "../../lib/colors";
import { Guest } from "../../types/Guests";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import QrReader from "react-qr-reader";
import { useState } from "react";

export default function GuestsPage() {
  const { guests, loading, filter, setFilter, fetchGuests, deleteGuest } = useGuests();
  const [scannerOpen, setScannerOpen] = useState(false);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFilter({ ...filter, [e.target.name]: e.target.value });
  };

  const handleScan = (data: string | null) => {
    if (!data) return;

    const guestId = data;
    const guest = guests.find(g => g.id === guestId);
    if (!guest) return;

    if (guest.guest_status !== "Presente") {
      guest.guest_status = "Presente";
      toast.success(`✅ Presença de ${guest.full_name} marcada com sucesso!`);
    }
  };

  const handleError = (err: any) => {
    console.error(err);
    toast.error("Erro ao acessar a câmera.");
  };

  return (
    <div className="container py-4">
      <h2 style={{ color: colors.primary, marginBottom: "1.5rem" }}>Convidados</h2>

      {/* Filtro e botão scanner */}
      <div className="row mb-3 align-items-center">
        <div className="col-md-4 mb-2">
          <select
            name="status"
            value={filter.status}
            onChange={handleFilterChange}
            className="form-select"
          >
            <option value="">Todos os status</option>
            <option value="registered">Registrado</option>
            <option value="present">Presente</option>
            <option value="absent">Ausente</option>
            <option value="invitation_generated">Convite Gerado</option>
          </select>
        </div>

        <div className="col-md-4 mb-2 d-flex gap-2">
          <button
            className="btn"
            style={{ backgroundColor: colors.primary, color: "white" }}
            onClick={fetchGuests}
          >
            Filtrar
          </button>

          <button
            className="btn"
            style={{
              backgroundColor: colors.primary, // usando primary da paleta
              color: "#fff",
              borderRadius: "0.5rem",
              fontWeight: 600,
              animation: "shake 1.5s infinite",
            }}
            onClick={() => setScannerOpen(true)}
          >
            📷 Marque presença automaticamente
          </button>
        </div>
      </div>

      {/* Tabela de convidados */}
       <GuestsTable
  guests={guests}
  loading={loading}
  onDelete={deleteGuest}
  onUpdate={async (updatedGuest) => {
    // atualiza o backend e depois refaz o fetch
    await fetchGuests();
  }}
/>



      {/* Scanner QR */}
      {scannerOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.8)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2000,
            padding: "1rem"
          }}
        >
          <button
            onClick={() => setScannerOpen(false)}
            style={{
              position: "absolute",
              top: "2em",
              right: "2em",
              fontSize: "1.5rem",
              color: "#fff",
              background: "transparent",
              border: "none",
              cursor: "pointer"
            }}
          >
            &times;
          </button>

          <div
            style={{
              background: "#fff",
              color: "#000",
              padding: "1rem 2rem",
              borderRadius: "8px",
              textAlign: "center",
              marginBottom: "1rem",
              fontSize: "1rem",
              fontWeight: 500,
            }}
          >
            Aponte a câmera para o QR Code do convidado para marcar presença automaticamente.
          </div>

          <QrReader
            delay={300}
            onError={handleError}
            onScan={handleScan}
            style={{ width: "300px", borderRadius: "12px" }}
          />
        </div>
      )}

      <ToastContainer position="top-right" autoClose={3000} />

      <style>
        {`
          @keyframes shake {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(-10deg); }
            50% { transform: rotate(10deg); }
            75% { transform: rotate(-10deg); }
          }
        `}
      </style>
    </div>
  );
}
