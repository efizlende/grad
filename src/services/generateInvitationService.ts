import { supabase } from "./supabaseClient";
import { uploadInvitationImage } from "../utils/uploadToStorage";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Falha ao carregar a imagem: ${src}`));
  });
}

export const generateInvitationService = async (params: {
  full_name: string;
  phone_number: string;
  template_image: string;
}) => {
  const { full_name, phone_number, template_image } = params;

  try {
    // 1️⃣ Criar usuário
    const { data: user, error: userError } = await supabase
      .from("users")
      .insert([{ full_name, phone_number }])
      .select()
      .single();
    if (userError || !user) throw new Error(userError?.message || "Erro ao criar usuário");

    // 2️⃣ Criar registro em guests
    const { error: guestError } = await supabase
      .from("guests")
      .insert([{ id: user.id, guest_status: "invitation_generated" }]);
    if (guestError) throw new Error(guestError.message || "Erro ao registrar convidado");

    // 3️⃣ Gerar código de 5 caracteres
    const code = Array.from({ length: 5 }, () =>
      Math.random() < 0.5
        ? String.fromCharCode(65 + Math.floor(Math.random() * 26))
        : Math.floor(Math.random() * 10).toString()
    ).join("");

    // 4️⃣ Gerar imagem do convite
    const img = await loadImage(template_image).catch(err => {
      console.log("Esse e o caminho", template_image);
      throw new Error("Não foi possível carregar a imagem do convite.");
    });

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas não suportado pelo navegador");

    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);
    ctx.font = "bold 28px Arial";
    ctx.fillStyle = "#000";
    ctx.fillText(`Código: ${code}`, 40, 60);
    ctx.fillText(`Nome: ${full_name}`, 40, 100);
    ctx.fillText(`Telefone: ${phone_number}`, 40, 140);

    // 5️⃣ Converter canvas em blob
    const blob: Blob = await new Promise((resolve, reject) =>
      canvas.toBlob(b => {
        if (b) resolve(b);
        else reject(new Error("Falha ao converter canvas em imagem"));
      }, "image/png")
    );

    // 6️⃣ Upload no Supabase Storage
    const invitation_image = await uploadInvitationImage(blob).catch(err => {
      throw new Error("Erro ao enviar imagem para o Storage");
    });

    // 7️⃣ Criar registro em invitations
    const { data: invitation, error: invitationError } = await supabase
      .from("invitations")
      .insert([{ code, user_id: user.id, invitation_image }])
      .select()
      .single();
    if (invitationError || !invitation) throw new Error(invitationError?.message || "Erro ao registrar convite");

    return { invitation, user };
  } catch (err: any) {
    // Repasse todos os erros para o hook / frontend
    throw new Error(err.message || "Erro desconhecido ao gerar convite");
  }
};
