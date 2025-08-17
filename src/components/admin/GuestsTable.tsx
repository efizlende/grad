import React, { useState } from "react";
import { Guest } from "../../types/Guests";
import { toast } from "react-toastify";
import { markGuestPresent } from "../../services/markGuestPresent";

type Props = {
  guests: Guest[];
  loading: boolean;
  onDelete: (id: string) => void;
  onUpdate: (updatedGuest: Guest) => void; // função para atualizar no frontend
};

const statusColors: Record<string, string> = {
  "Incompleto": "#FFA500",
  "Convite Gerado": "#1E90FF",
  "Registrado": "#32CD32",
  "Presente": "#008000",
  "Ausente": "#FF0000",
};

export const GuestsTable: React.FC<Props> = ({ guests, loading, onDelete, onUpdate }) => {
  const [markingId, setMarkingId] = useState<string | null>(null);

  if (loading) return <p>Carregando...</p>;

 const handleMarkPresence = async (guest: Guest) => {
  try {
    const updated = await markGuestPresent(guest.id);


    // Atualiza frontend
    onUpdate({ ...guest, guest_status: "Presente", registered_at: new Date().toISOString() });
    toast.success(`✅ Presença de ${guest.full_name} marcada com sucesso!`);
  } catch (error) {
    console.error("Erro ao marcar presença:", error);
    toast.error("Não foi possível marcar presença. Tente novamente.");
  }
};

  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Email</th>
          <th>Telefone</th>
          <th>Status</th>
          <th>Endereço</th>
          <th>Informações Adicionais</th>
          <th>QR Code</th>
          <th>Registrado em</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {guests.map((guest) => (
          <tr key={guest.id}>
            <td>{guest.full_name}</td>
            <td>{guest.email}</td>
            <td>{guest.phone_number}</td>
            <td>
              <span
                style={{
                  backgroundColor: statusColors[guest.guest_status] || "#ccc",
                  color: "#fff",
                  padding: "0.3rem 0.6rem",
                  borderRadius: "0.4rem",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                }}
              >
                {guest.guest_status}
              </span>
            </td>
            <td>{guest.address || "-"}</td>
            <td>{guest.additional_info || "-"}</td>
            <td>{guest.qr_code ? <img src={guest.qr_code} alt="QR Code" width={50} /> : "-"}</td>
            <td>{guest.registered_at ? new Date(guest.registered_at).toLocaleString("pt-MZ") : "-"}</td>
            <td>
              <div className="d-flex gap-1">
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => handleMarkPresence(guest)}
                  disabled={guest.guest_status === "Presente" || markingId === guest.id}
                >
                  {markingId === guest.id ? "Marcando..." : "Marcar Presença"}
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => onDelete(guest.id)}
                >
                  Apagar
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
