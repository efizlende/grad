import React from 'react';
import { Container } from 'react-bootstrap';
import { colors } from '../lib/colors';

const Footer: React.FC = () => {
  return (
    <footer
      style={{
        backgroundColor: colors.primary,
        color: 'white',
        padding: '2rem 0',
        textAlign: 'center',
        marginTop: '2rem',
      }}
    >
      <Container>
        <p style={{ fontSize: '1.2rem', fontWeight: '500', marginBottom: '1rem' }}>
         🌍 "O futuro pertence àqueles que acreditam na beleza dos seus sonhos."
        </p>
        <hr style={{ borderColor: 'rgba(255,255,255,0.3)' }} />
        <p>© 2025 Todos os direitos reservados.</p>
        <p>Desenvolvido por Eng. Ernesto Uanicela</p>
      </Container>
    </footer>
  );
};

export default Footer;
