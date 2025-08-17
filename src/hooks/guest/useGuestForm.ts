import { useState, useRef } from 'react';
import { supabase } from '../../services/supabaseClient';
import QRCode from 'qrcode';
import html2canvas from 'html2canvas';

export const useGuestForm = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [invitationCode, setInvitationCode] = useState('');
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [error, setError] = useState('');

  const flyerRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName || !email || !phoneNumber || !invitationCode) {
      setError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setError('');

    try {
      // Gerar QR code
      const qrLink = `${window.location.origin}/guest?codigo=${invitationCode}`;
      const qrUrl = await QRCode.toDataURL(qrLink, { margin: 2, width: 300 });
      setQrCodeUrl(qrUrl);

      // Atualizar usuário existente (nome e telefone)
      const { data: userData, error: userError } = await supabase
        .from('users')
        .update({ full_name: fullName, phone_number: phoneNumber })
        .eq('email', email)
        .select();

      if (userError) throw userError;
      if (!userData || userData.length === 0) {
        throw new Error('Código de convite inválido ou usuário não encontrado.');
      }

      const userId = userData[0].id;

      // Criar ou atualizar dados do convidado
      const { error: guestError } = await supabase.from('guests').upsert({
        id: userId,
        address,
        additional_info: additionalInfo,
        qr_code: qrUrl,
        guest_status: 'invitation_generated',
      });

      if (guestError) throw guestError;
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Erro ao salvar dados. Tente novamente.');
    }
  };

  const handleDownloadFlyer = async () => {
    if (!flyerRef.current) return;
    const canvas = await html2canvas(flyerRef.current, {
      backgroundColor: null,
      scale: 2,
    });
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `convite_${fullName}.png`;
    link.click();
  };

  return {
    fullName,
    setFullName,
    email,
    setEmail,
    phoneNumber,
    setPhoneNumber,
    address,
    setAddress,
    additionalInfo,
    setAdditionalInfo,
    invitationCode,
    setInvitationCode,
    qrCodeUrl,
    error,
    flyerRef,
    handleSubmit,
    handleDownloadFlyer,
  };
};
