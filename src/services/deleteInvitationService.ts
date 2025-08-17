// src/services/deleteInvitationService.ts
import { supabase } from "./supabaseClient";

export const deleteInvitationService = async (invitationId: string, userId: string) => {
  try {
    // 1️⃣ Apagar convite
    const { error: invitationError } = await supabase
      .from("invitations")
      .delete()
      .eq("id", invitationId);
    if (invitationError) throw invitationError;

    // 2️⃣ Apagar usuário
    const { error: userError } = await supabase
      .from("users")
      .delete()
      .eq("id", userId);
    if (userError) throw userError;

    return true;
  } catch (err) {
    console.error("Erro ao apagar convite:", err);
    throw err;
  }
};
