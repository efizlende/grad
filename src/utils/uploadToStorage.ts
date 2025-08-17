import { supabase } from "../services/supabaseClient";

export const uploadInvitationImage = async (
  file: Blob | File
): Promise<string> => {
  const timestamp = Date.now();
  const fileName = `${timestamp}.png`; // nome seguro
  const path = fileName;

  const { data, error } = await supabase.storage
    .from("invitations")
    .upload(path, file, { upsert: true });

  if (error) throw error;

  const { data: publicUrlData } = supabase.storage
    .from("invitations")
    .getPublicUrl(path);

  return publicUrlData.publicUrl;
};
