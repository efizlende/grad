import React, { useState, useRef } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import { colors } from '../lib/colors';
import { motion } from 'framer-motion';
import QRCode from 'qrcode';
import html2canvas from 'html2canvas';
import { supabase } from '../services/supabaseClient';
import { UserRow } from '../types/UserRow';

const GuestForm: React.FC = () => {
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
    // 1️⃣ Verificar se o código do convite existe e obter o usuário associado
    const { data: invitationData, error: invitationError } = await supabase
      .from('invitations')
      .select('user_id, code')
      .eq('code', invitationCode)
      .single();

    if (invitationError || !invitationData) {
      throw new Error('Código de convite inválido ou não encontrado.');
    }

    const userId = invitationData.user_id;

    // 2️⃣ Verificar se o convidado já se registrou
    const { data: guestData, error: guestError } = await supabase
      .from('guests')
      .select('guest_status, qr_code')
      .eq('id', userId)
      .single();

    if (guestError) throw guestError;

    if (guestData?.guest_status === 'registered' || guestData?.qr_code) {
      throw new Error('Ja marcaste a sua presenca. Não é possível registrar se novamente.');
    }

    // 3️⃣ Obter dados do usuário para validar email
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (userError || !userData) {
      throw new Error('Lamentamos, mas o seu codigo esta erado, verifique o codigo fornecido no seu convite.');
    }

   // if (userData.email !== email) {
   //   throw new Error('O email informado não corresponde ao usuário do convite.');
   // }

    // 4️⃣ Atualizar os dados do usuário
    const { error: updateUserError } = await supabase
      .from('users')
      .update({ full_name: fullName, phone_number: phoneNumber })
      .eq('id', userId);

    if (updateUserError) throw updateUserError;

    // 5️⃣ Criar ou atualizar dados do convidado
    const { error: upsertGuestError } = await supabase.from('guests').upsert({
      id: userId,
      address,
      additional_info: additionalInfo,
      guest_status: 'registered', // agora registrado
    });

    if (upsertGuestError) throw upsertGuestError;

    // 6️⃣ Gerar QR code
    const qrLink = `${window.location.origin}/guest?codigo=${invitationCode}`;
    const qrUrl = await QRCode.toDataURL(qrLink, { margin: 2, width: 300 });
    setQrCodeUrl(qrUrl);

    // 7️⃣ Atualizar convidado com QR code
    await supabase.from('guests').update({ qr_code: qrUrl }).eq('id', userId);

    // 8️⃣ Limpar formulário após sucesso
    setFullName('');
    setEmail('');
    setPhoneNumber('');
    setAddress('');
    setAdditionalInfo('');
    setInvitationCode('');

  } catch (err: any) {
    console.error(err);
    setError(err.message || 'Erro ao salvar dados. Tente novamente.');
  }
};



  const handleDownloadFlyer = async () => {
    if (!flyerRef.current) return;
    const canvas = await html2canvas(flyerRef.current, {
      backgroundColor: null, // mantém transparência se quiser
      scale: 2, // aumenta resolução
    });
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `convite_${fullName}.png`;
    link.click();
  };

  return (
    <motion.section
      id="guest-form"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      style={{ padding: '4rem 2rem', backgroundColor: '#F5F5F5' }}
    >
      <Container style={{ maxWidth: '600px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: colors.primary }}>
          Formulário do Convidado
        </h2>

        {error && <Alert variant="danger">{error}</Alert>}

        <motion.div whileHover={{ scale: 1.01 }} transition={{ duration: 0.3 }}>
          <Form onSubmit={handleSubmit}>
            {/* === Campos do Form === */}
            <Form.Group className="mb-3">
              <Form.Label>Nome Completo *</Form.Label>
              <Form.Control
              placeholder='Seu nome completo'
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email *</Form.Label>
              <Form.Control
              placeholder='ex: email@gmail.com'
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Telefone *</Form.Label>
              <Form.Control
              placeholder='ex: 846366613'
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Endereço</Form.Label>
              <Form.Control
                type="text"
                value={address}
                placeholder='Endereco'
                onChange={(e) => setAddress(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Informações Adicionais</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={additionalInfo}
                onChange={(e) => setAdditionalInfo(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Código do Convite *</Form.Label>
              <Form.Control
                type="text"
                value={invitationCode}
                onChange={(e) => setInvitationCode(e.target.value)}
              />
            </Form.Group>

            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
              <Button type="submit" style={{ backgroundColor: colors.accent, border: 'none', width: '100%', fontWeight: 700 }}>
                Gerar QR Code para a festa
              </Button>
            </motion.div>
          </Form>
        </motion.div>

        {qrCodeUrl && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center', marginTop: '2rem' }}
          >
           {/* Flyer completo */}
          <div
            ref={flyerRef}
            style={{
              background: `url('https://wkvbntrlxykwedbxvgjw.supabase.co/storage/v1/object/public/invitations/flyer_bg.png') no-repeat center/cover`,
              padding: '2rem',
              borderRadius: '12px',
              color: '#fff',
              marginBottom: '1.5rem',
              fontWeight: 600,
              boxShadow: '0 6px 12px rgba(0,0,0,0.3)',
              textAlign: 'center',
            }}
          >
            <img
              src="/public/logo.png"
              alt="Logo Evento"
              style={{ width: '120px', marginBottom: '10px' }}
            />
            <h3>🎉 Código de acesso à festa 🎉</h3>
            <p>{fullName}, seu acesso foi confirmado!</p>
            <img
              src={qrCodeUrl}
              alt="QR Code do convite"
              style={{
                maxWidth: '250px',
                borderRadius: '8px',
                margin: '1rem auto',
                display: 'block',
                boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
              }}
            />
            {/* Nota de segurança */}
            <p
              style={{
                marginTop: '1rem',
                fontSize: '0.85rem',
                color: '#FFD700', // dourado para destacar
                fontWeight: 400,
              }}
            >
              ⚠️ Este código não pode ser compartilhado e deve ser apresentado no dia da festa como credencial de acesso.
            </p>
          </div>


            <motion.button
              whileHover={{
                scale: 1.05,
                backgroundColor: colors.primary,
                color: colors.textPrimary,
              }}
              style={{
                backgroundColor: colors.accent,
                border: 'none',
                color: colors.textPrimary,
                fontWeight: 700,
                padding: '0.6rem 1.8rem',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
              onClick={handleDownloadFlyer}
            >
              Baixar o codigo
            </motion.button>
          </motion.div>
        )}
      </Container>
    </motion.section>
  );
};

export default GuestForm;
