/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_ORIGIN: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
interface IProduct {
  id: string;
  description: string;
  image: string;
  title: string;
  category: string;
  price: number | null;
}
interface IBuyer {
  payment: TPayment;
  email: string;
  phone: string;
  address: string;
}    