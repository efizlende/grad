export type Invitation = {
  id: string;
  code: string;
  user_id: string;
  full_name: string;
  phone_number: string;
  created_at: string;
  expires_at: string;
  invitation_image: string | null; // caminho ou base64 do convite
};
