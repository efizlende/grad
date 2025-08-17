import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { colors } from '../../lib/colors';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const navItems = [
    { label: 'Dress Code', href: '#dresscode' },
    { label: 'Informações', href: '#info' },
    { label: 'Localização', href: '#register' },
  ];

  // 👉 Coloca aqui a URL pública do Supabase
  const logoUrl = "https://wkvbntrlxykwedbxvgjw.supabase.co/storage/v1/object/public/invitations/logo.png";

  return (
    <Navbar expand="lg" sticky="top" style={{ backgroundColor: colors.primary }}>
      <Container>
        <Navbar.Brand href="#home">
          <img src={logoUrl} alt="Logo" style={{ width: '2em', height: '2em' }} />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            {navItems.map((item, idx) => (
              <motion.a
                key={idx}
                href={item.href}
                style={{
                  margin: '0 10px',
                  color: colors.textPrimary,
                  fontWeight: 600,
                  textDecoration: 'none',
                  cursor: 'pointer',
                  padding: '0.5rem 1rem',
                  borderRadius: '6px',
                }}
                whileHover={{ backgroundColor: '#FFD700' }}
                transition={{ duration: 0.3 }}
              >
                {item.label}
              </motion.a>
            ))}

            <motion.button
              whileHover={{ backgroundColor: '#FFD700' }}
              style={{
                backgroundColor: colors.accent,
                border: 'none',
                color: colors.textPrimary,
                fontWeight: 700,
                padding: '0.8rem 2rem',
                fontSize: '1rem',
                borderRadius: '8px',
                cursor: 'pointer',
                marginLeft: '15px',
              }}
              onClick={() => window.location.href = '/guest-form'}
            >
              Registrar-se
            </motion.button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
