// src/services/markGuestPresent.ts
import { supabase } from "./supabaseClient";

export const markGuestPresent = async (guestId: string) => {
  // Atualiza apenas se ainda não estiver Presente
  const { data, error } = await supabase
    .from("guests")
    .update({
      guest_status: "Presente",
      registered_at: new Date().toISOString()
    })
    .eq("id", guestId)
    .neq("guest_status", "Presente");

  if (error) {
    console.error("Erro ao marcar presença:", error);
    throw error;
  }

  return data; // retorna array com registro atualizado ou vazio
};
