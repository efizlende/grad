import React, { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { Modal, Button, Card } from "react-bootstrap";

interface InviteData {
  nome: string;
  email: string;
  dressCode: string;
  localizacao: string;
  numeroConvite: string;
}

const QrCodeCard: React.FC<{ data: InviteData }> = ({ data }) => {
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [show, setShow] = useState(false);

  const flyerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const generateQr = async () => {
      const qrData = `
      🎉 Evento Exclusivo 🎉
      Nome: ${data.nome}
      Email: ${data.email}
      Dress Code: ${data.dressCode}
      Localização: ${data.localizacao}
      Nº Convite: ${data.numeroConvite}
      `;
      const url = await QRCode.toDataURL(qrData, { width: 200 });
      setQrCodeUrl(url);
    };
    generateQr();
  }, [data]);

  return (
    <>
      <Card className="text-center shadow-lg" style={{ borderRadius: "20px" }}>
        <Card.Body>
          <h4 className="fw-bold">Convite Exclusivo</h4>
          <div ref={flyerRef} className="p-3 bg-light" style={{ borderRadius: "15px" }}>
            <img
              src="https://wkvbntrlxykwedbxvgjw.supabase.co/storage/v1/object/public/invitations/logo.png"
              alt="Logo Evento"
              style={{ width: "80px", marginBottom: "10px" }}
            />
            <p className="fw-semibold">🎉 {data.nome}, você está convidado! 🎉</p>
            <img src={qrCodeUrl} alt="QR Code" className="img-fluid" />
          </div>
          <Button
            variant="warning"
            className="mt-3 fw-bold"
            style={{ borderRadius: "30px" }}
            onClick={() => setShow(true)}
          >
            Ver Detalhes
          </Button>
        </Card.Body>
      </Card>

      {/* Modal com informações organizadas */}
      <Modal show={show} onHide={() => setShow(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Detalhes do Convite</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <ul className="list-group">
            <li className="list-group-item"><b>Nome:</b> {data.nome}</li>
            <li className="list-group-item"><b>Email:</b> {data.email}</li>
            <li className="list-group-item"><b>Dress Code:</b> {data.dressCode}</li>
            <li className="list-group-item"><b>Localização:</b> {data.localizacao}</li>
            <li className="list-group-item"><b>Nº Convite:</b> {data.numeroConvite}</li>
          </ul>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Fechar
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default QrCodeCard;
