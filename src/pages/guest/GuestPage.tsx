import { useLocation } from 'react-router-dom';
import { Container, Card } from 'react-bootstrap';

const GuestPage = () => {
  const query = new URLSearchParams(useLocation().search);
  const codigo = query.get('codigo');

  // TODO: aqui buscarias no backend os dados reais do convidado usando o código
  const convidado = {
    nome: 'Exemplo Convidado',
    email: 'convidado@email.com',
    telefone: '+258 84 000 0000',
    codigo: codigo,
  };

  return (
    <Container className="py-5">
      <Card className="p-4 shadow-lg text-center">
        <h2>🎉 Bem-vindo à Festa! 🎉</h2>
        <p><b>Nome:</b> {convidado.nome}</p>
        <p><b>Email:</b> {convidado.email}</p>
        <p><b>Telefone:</b> {convidado.telefone}</p>
        <p><b>Código de Convite:</b> {convidado.codigo}</p>
        <h4 className="mt-4 text-success fw-bold">✅ Convidado Confirmado</h4>
      </Card>
    </Container>
  );
};

export default GuestPage;
