import { supabase } from "./supabaseClient";
import { Invitation } from "../types/Invitation";

export const fetchInvitationsService = async (filter: { code: string }) => {
  let query = supabase
    .from("invitations")
    .select(`
      id,
      code,
      created_at,
      expires_at,
      invitation_image,
      user_id,
      users!invitations_user_id_fkey (
        full_name,
        phone_number
      )
    `);

  // ✅ Filtra somente pelo código do convite
  if (filter.code) {
    const search = `%${filter.code}%`;
    query = query.ilike("code", search);
  }

  const { data, error } = await query;
  if (error) throw error;

  const mapped: Invitation[] = (data || []).map((inv: any) => ({
    id: inv.id,
    code: inv.code,
    user_id: inv.user_id,
    full_name: inv.users.full_name,
    phone_number: inv.users.phone_number,
    created_at: inv.created_at,
    expires_at: inv.expires_at,
    invitation_image: inv.invitation_image || null,
  }));

  return mapped;
};
