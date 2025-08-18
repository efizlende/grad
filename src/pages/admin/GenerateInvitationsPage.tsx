// src/pages/admin/GenerateInvitationsPage.tsx
import React from "react";
import { colors } from "../../lib/colors";
import { GenerateInvitationForm } from "../../components/admin/GenerateInvitationForm";
export default function GenerateInvitationsPage() {
const templateImage = "https://wkvbntrlxykwedbxvgjw.supabase.co/storage/v1/object/public/invitations/convite1.png";


  return (
    <div className="container py-4">
      <h2 style={{ color: colors.primary, marginBottom: "1.5rem" }}>Gerar Convite</h2>
      <GenerateInvitationForm template_image={templateImage} />
    </div>
  );
}
