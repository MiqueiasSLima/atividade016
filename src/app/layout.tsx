import type { Metadata } from "next";
import "./styles/globals.css";
import Header from "@/app/components/Header/index";
import Footer from "@/app/components/Footer/index";

export const metadata: Metadata = {
  title: "Viajinx",
  description: "Agência de viagens Viajinx, viaje sem medo!",
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="pt-BR">
      <body>
        <Header/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
