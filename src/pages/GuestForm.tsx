import React, { useState, useRef } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import { colors } from '../lib/colors';
import { motion } from 'framer-motion';
import QRCode from 'qrcode';
import html2canvas from 'html2canvas';
import { supabase } from '../services/supabaseClient';

const GuestForm: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [invitationCode, setInvitationCode] = useState('');
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [error, setError] = useState('');

  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);

  const flyerRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName || !email || !phoneNumber || !invitationCode) {
      setError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setError('');
    setIsGenerating(true);

    try {
      const { data: invitationData, error: invitationError } = await supabase
        .from('invitations')
        .select('user_id, code')
        .eq('code', invitationCode)
        .single();

      if (invitationError || !invitationData) {
        throw new Error('Código de convite inválido ou não encontrado.');
      }

      const userId = invitationData.user_id;

      const { data: guestData, error: guestError } = await supabase
        .from('guests')
        .select('guest_status, qr_code')
        .eq('id', userId)
        .single();

      if (guestError) throw guestError;

      if (guestData?.guest_status === 'registered' || guestData?.qr_code) {
        throw new Error('Já marcaste a sua presença. Não é possível registrar-se novamente.');
      }

      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (userError || !userData) {
        throw new Error('Lamentamos, mas o seu código está errado, verifique o código fornecido no seu convite.');
      }

      // Atualiza usuário incluindo email
      const { error: updateUserError } = await supabase
        .from('users')
        .update({ full_name: fullName, phone_number: phoneNumber, email })
        .eq('id', userId);

      if (updateUserError) throw updateUserError;

      // Atualiza guest
      const { error: upsertGuestError } = await supabase.from('guests').upsert({
        id: userId,
        address,
        additional_info: additionalInfo,
        guest_status: 'registered',
      });

      if (upsertGuestError) throw upsertGuestError;

      // Gera QR code
      const qrLink = `${window.location.origin}/guest?codigo=${invitationCode}`;
      const qrUrl = await QRCode.toDataURL(qrLink, { margin: 2, width: 300 });
      setQrCodeUrl(qrUrl);

      await supabase.from('guests').update({ qr_code: qrUrl }).eq('id', userId);

      // Limpar campos
      setFullName('');
      setEmail('');
      setPhoneNumber('');
      setAddress('');
      setAdditionalInfo('');
      setInvitationCode('');

      setIsGenerated(true);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Erro ao salvar dados. Tente novamente.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadFlyer = async () => {
    if (!flyerRef.current) return;
    const canvas = await html2canvas(flyerRef.current, {
      backgroundColor: null,
      scale: 2,
      useCORS: true,
    });
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `convite_${fullName || 'convidado'}.png`;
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
            <Form.Group className="mb-3">
              <Form.Label>Nome Completo *</Form.Label>
              <Form.Control
                placeholder="Seu nome completo"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email *</Form.Label>
              <Form.Control
                placeholder="ex: email@gmail.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Telefone *</Form.Label>
              <Form.Control
                placeholder="ex: 846366613"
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
                placeholder="Endereço"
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
              <Button
                type="submit"
                style={{ backgroundColor: colors.accent, border: 'none', width: '100%', fontWeight: 700 }}
                disabled={isGenerating || isGenerated}
              >
                {isGenerating
                  ? 'Gerando...'
                  : isGenerated
                  ? 'Convite Gerado'
                  : 'Gerar QR Code para a festa'}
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
            <div
              ref={flyerRef}
              style={{
                position: 'relative',
                padding: '2rem',
                borderRadius: '12px',
                marginBottom: '1.5rem',
                fontWeight: 600,
                boxShadow: '0 6px 12px rgba(0,0,0,0.3)',
                textAlign: 'center',
              }}
            >
              <img
                src="https://wkvbntrlxykwedbxvgjw.supabase.co/storage/v1/object/public/invitations/acess2.jpg"
                alt="Fundo do convite"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: '12px',
                  zIndex: 0,
                }}
              />

              <div style={{ position: 'relative', zIndex: 1, color: 'black' }}>
                <h3>Código de acesso 🎉</h3>
                <p>Parabéns, a sua presença foi confirmada e esperamos por você!</p>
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
                <p
                  style={{
                    marginTop: '1rem',
                    fontSize: '0.85rem',
                    color: 'black',
                    fontWeight: 400,
                  }}
                >
                  ⚠️ Este código não pode ser compartilhado e deve ser apresentado no dia da festa como credencial de acesso.
                </p>
              </div>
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
              Baixar o código
            </motion.button>
          </motion.div>
        )}
      </Container>
    </motion.section>
  );
};

export default GuestForm;
