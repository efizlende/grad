import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaCalendarAlt, FaClock } from 'react-icons/fa';
import { colors } from '../../lib/colors';

const infoCards = [
  { title: 'Data', text: '5 de Setembro de 2025', icon: <FaCalendarAlt size={30} /> },
  { title: 'Hora', text: '16:00', icon: <FaClock size={30} /> },
  {
    title: 'Local',
    text: 'Manga, cidade da Beira, Moçambique',
    icon: <FaMapMarkerAlt size={30} />,
    button: { text: 'Ver Localização', link: 'https://www.google.com/maps/search/?api=1&query=Manga,+Beira,+Mozambique'},
  },
];

const EventInfoCards: React.FC = () => {
  return (
    <section id="info" style={{ padding: '4rem 2rem', backgroundColor: '#F5F5F5' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: colors.textPrimary }}>
        Informações do Evento
      </h2>
      <Row className="justify-content-center g-4">
        {infoCards.map((card, idx) => {
          const xStart = (Math.random() - 0.5) * 500;
          const yStart = (Math.random() - 0.5) * 500;

          return (
            <Col md={4} key={idx}>
              <motion.div
                initial={{ opacity: 0, x: xStart, y: yStart, rotate: (Math.random() - 0.5) * 90 }}
                animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
                transition={{ duration: 1 + idx * 0.3, ease: 'easeOut' }}
                whileHover={{ scale: 1.05, backgroundColor: colors.primary, transition: { duration: 0.3 } }}
              >
                <Card style={{ padding: '2rem', textAlign: 'center', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', borderRadius: '15px' }}>
                  <motion.div whileHover={{ scale: 1.2, color: colors.accent }} transition={{ duration: 0.3 }} style={{ marginBottom: '1rem', color: colors.primary }}>
                    {card.icon}
                  </motion.div>
                  <Card.Title>{card.title}</Card.Title>
                  <Card.Text>{card.text}</Card.Text>
                  {card.button && (
                    <motion.button
                      whileHover={{ backgroundColor: colors.primary, color: colors.textPrimary }}
                      style={{
                        marginTop: '1rem',
                        backgroundColor: colors.accent,
                        border: 'none',
                        color: colors.textPrimary,
                        padding: '0.5rem 1.2rem',
                        fontWeight: 700,
                        borderRadius: '8px',
                        cursor: 'pointer',
                      }}
                      onClick={() => window.open(card.button?.link, '_blank')}
                    >
                      {card.button.text}
                    </motion.button>
                  )}
                </Card>
              </motion.div>
            </Col>
          );
        })}
      </Row>
    </section>
  );
};

export default EventInfoCards;
