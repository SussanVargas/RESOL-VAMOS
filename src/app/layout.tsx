import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RESOL-VAMOS · Mesa de ayuda ERP",
  description: "Envía una solicitud de ayuda y recibe atención del responsable de tu área.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
