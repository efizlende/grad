import { useState, useEffect } from "react";
import { Guest } from "../../types/Guests";
import { fetchGuestsService, deleteGuestService } from "../../services/fetchGuestsService";

export const useGuests = () => {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ search: "", status: "" });

  const fetchGuests = async () => {
    setLoading(true);
    try {
      const data = await fetchGuestsService(filter);
      setGuests(data);
    } catch (error) {
      console.error("Erro ao buscar convidados:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGuests();
  }, [filter]);

  const deleteGuest = async (id: string) => {
    if (!confirm("Tem certeza que deseja apagar este convidado?")) return;
    try {
      await deleteGuestService(id);
      fetchGuests();
    } catch (error) {
      console.error("Erro ao apagar convidado:", error);
    }
  };

  return { guests, loading, filter, setFilter, fetchGuests, deleteGuest };
};
