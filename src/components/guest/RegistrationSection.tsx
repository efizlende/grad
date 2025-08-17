import React from 'react';
import { colors } from '../../lib/colors';
import { motion } from 'framer-motion';

const RegistrationSection: React.FC = () => {
  return (
    <motion.section
      id="register"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      style={{ padding: '4rem 2rem', backgroundColor: '#F5F5F5', textAlign: 'center' }}
    >
      <h2 style={{ color: colors.primary, marginBottom: '1.5rem' }}>Confirme sua Presença</h2>
      <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
        Para garantir seu lugar na festa, registre-se preenchendo o formulário abaixo.
      </p>
      <motion.button
        whileHover={{ scale: 1.05, backgroundColor: colors.primary, color: colors.textPrimary }}
        style={{
          backgroundColor: colors.accent,
          border: 'none',
          color: colors.textPrimary,
          fontWeight: 700,
          padding: '0.8rem 2rem',
          fontSize: '1.2rem',
          borderRadius: '8px',
          cursor: 'pointer',
        }}
         onClick={() => window.location.href = '/guest-form'}
      >
        Registrar-se Agora
      </motion.button>
    </motion.section>
  );
};

export default RegistrationSection;
