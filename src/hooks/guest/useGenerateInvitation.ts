import { useState } from "react";
import { generateInvitationService } from "../../services/generateInvitationService";

export const useGenerateInvitation = () => {
  const [loading, setLoading] = useState(false);
  const [generatedInvitation, setGeneratedInvitation] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const generateInvitation = async (full_name: string, phone_number: string, template_image: string) => {
    setLoading(true);
    setError(null);
    try {
      const invitation = await generateInvitationService({
        full_name,
        phone_number,
        template_image
      });
      setGeneratedInvitation(invitation);
    } catch (err: any) {
      console.error("Erro ao gerar convite:", err);
      setError(err.message || "Erro desconhecido");
    } finally {
      setLoading(false);
    }
  };

  return { loading, generatedInvitation, error, generateInvitation };
};
