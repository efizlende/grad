/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_API_URL: string;
    // adicione aqui outras variáveis do .env se necessário
  }
  
  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
  