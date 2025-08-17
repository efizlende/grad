import { useState, useEffect } from "react";
import { Invitation } from "../../types/Invitation";
import { fetchInvitationsService } from "../../services/fetchInvitationsService";

export const useInvitations = () => {
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ code: "" }); // ✅ Mudou de 'search' para 'code'

  const fetchInvitations = async () => {
    setLoading(true);
    try {
      const data = await fetchInvitationsService(filter);
      setInvitations(data);
    } catch (error) {
      console.error("Erro ao buscar convites:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvitations();
  }, [filter]);

  return { invitations, loading, filter, setFilter, fetchInvitations };
};
