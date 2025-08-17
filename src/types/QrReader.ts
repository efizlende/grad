// src/@types/react-qr-reader.d.ts
declare module "react-qr-reader" {
  import { ComponentType } from "react";

  interface QrReaderProps {
    onScan?: (data: string | null) => void;
    onError?: (err: any) => void;
    delay?: number;
    style?: React.CSSProperties;
    facingMode?: "user" | "environment";
  }

  const QrReader: ComponentType<QrReaderProps>;

  export default QrReader;
}
