import React, { useState, useEffect } from 'react';
import { colors } from '../../lib/colors';
import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';

const heroImages = 
[
  'https://wkvbntrlxykwedbxvgjw.supabase.co/storage/v1/object/public/invitations/er1.jpeg', 
  'https://wkvbntrlxykwedbxvgjw.supabase.co/storage/v1/object/public/invitations/Belga.jpeg',
  'https://wkvbntrlxykwedbxvgjw.supabase.co/storage/v1/object/public/invitations/grad.jpg'
];

const HeroSection: React.FC = () => {
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setBgIndex((prev) => (prev + 1) % heroImages.length), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      style={{
        backgroundImage: `url(${heroImages[bgIndex]})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '50vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
      }}
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2 }}
        style={{
          backgroundColor: 'rgba(0,0,0,0.5)',
          padding: '2rem',
          borderRadius: '15px',
          textAlign: 'center',
        }}
      >
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700' }}>
          <Typewriter
            words={[
    '🎓 Conheça os graduados',
    '🏆 Celebrando conquistas',
    '🎉 Esperamos por você, nesta data especial'
  ]}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </h1>
        <p style={{ fontSize: '1.2rem', marginTop: '1rem' }}>
          5 de Setembro de 2025 
        </p>
        <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} style={{ marginTop: '1.5rem' }}>
          <motion.button
            whileHover={{ backgroundColor: colors.primary, color: colors.textPrimary }}
            style={{
              backgroundColor: colors.accent,
              border: 'none',
              color: colors.textPrimary,
              fontWeight: 700,
              padding: '0.6rem 1.8rem',
              fontSize: '1rem',
              borderRadius: '8px',
              cursor: 'pointer',
            }}
             onClick={() => window.location.href = '/guest-form'}
          >
            Registrar-se
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default HeroSection;
