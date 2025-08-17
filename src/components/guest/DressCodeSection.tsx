import React from 'react';
import { Container, Card, Row, Col } from 'react-bootstrap';
import { colors } from '../../lib/colors';
import { motion } from 'framer-motion';

const dressCode = [
  { title: 'Traje Formal', text: 'Use cores claras e elegantes. Evite roupas esportivas.' },
  { title: 'Acessórios', text: 'Chapéus, gravatas e acessórios decorativos são bem-vindos.' },
  { title: 'Sapatos', text: 'Sapatos fechados ou elegantes. Evite tênis casual.' },
];

const DressCodeSection: React.FC = () => {
  return (
    <section id="dresscode" style={{ padding: '4rem 2rem', backgroundColor: '#fff' }}>
      <Container>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: colors.primary }}>Dress Code</h2>
        <Row className="g-4 justify-content-center">
          {dressCode.map((item, idx) => {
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
                  <Card style={{ padding: '1.5rem', textAlign: 'center', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', borderRadius: '15px' }}>
                    <Card.Title style={{ color: colors.accent, marginBottom: '1rem' }}>{item.title}</Card.Title>
                    <Card.Text>{item.text}</Card.Text>
                  </Card>
                </motion.div>
              </Col>
            );
          })}
        </Row>
      </Container>
    </section>
  );
};

export default DressCodeSection;
