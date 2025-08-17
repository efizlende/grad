export type Guest = {
  id: string;
  full_name: string;
  email: string;
  phone_number: string;
  guest_status: string; // agora em português
  address: string | null;
  additional_info: string | null;
  qr_code?: string | null;
  registered_at?: string | null;
};
