import { supabase } from "./supabaseClient";
import { Guest } from "../types/Guests";

// Mapear status do inglês para português apenas para exibição
const statusMap: Record<string, string> = {
  incomplete: "Incompleto",
  invitation_generated: "Convite Gerado",
  registered: "Registrado",
  present: "Presente",
  absent: "Ausente",
};

export const fetchGuestsService = async (filter: { search: string; status: string }) => {
  let query = supabase
    .from("guests")
    .select(`
      id,
      guest_status,
      address,
      additional_info,
      qr_code,
      registered_at,
      users (
        full_name,
        email,
        phone_number
      )
    `);

  // ✅ Filtrar pelo status original do banco
  if (filter.status) query = query.eq("guest_status", filter.status);

  // ✅ Filtrar pelo nome ou email do usuário
  if (filter.search) {
    const search = `%${filter.search}%`;
    query = query.or(
      `users.full_name.ilike.${search},users.email.ilike.${search}`
    );
  }

  const { data, error } = await query;
  if (error) throw error;

  const mapped: Guest[] = (data || []).map((g: any) => ({
    id: g.id,
    full_name: g.users.full_name,
    email: g.users.email,
    phone_number: g.users.phone_number,
    guest_status: statusMap[g.guest_status] || g.guest_status, // só traduzir para exibição
    address: g.address,
    additional_info: g.additional_info,
    qr_code: g.qr_code,
    registered_at: g.registered_at,
  }));

  // Ordenar pelo nome
  mapped.sort((a, b) => a.full_name.localeCompare(b.full_name));

  return mapped;
};



// Deleta o convidado e seus convites
export const deleteGuestService = async (guestId: string) => {
  try {
    const userId = guestId; // guest.id é o mesmo que user.id

    // 1️⃣ Deletar convites do usuário
    const { error: invitationError } = await supabase
      .from("invitations")
      .delete()
      .eq("user_id", userId);
    if (invitationError) throw invitationError;

    // 2️⃣ Deletar o guest
    const { error: guestError } = await supabase
      .from("guests")
      .delete()
      .eq("id", guestId);
    if (guestError) throw guestError;

    // 3️⃣ Deletar o usuário
    const { error: userError } = await supabase
      .from("users")
      .delete()
      .eq("id", userId);
    if (userError) throw userError;

    return true;
  } catch (err: any) {
    console.error("Erro ao apagar convidado:", err);
    throw new Error(err.message || "Erro desconhecido ao apagar convidado");
  }
};
