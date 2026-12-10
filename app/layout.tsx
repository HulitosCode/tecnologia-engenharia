import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Icons from "./components/Icons";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "UmZero | Engenharia e Tecnologia",
  description:
    "Website institucional da UmZero, empresa moçambicana de engenharia e tecnologia. Apresenta soluções digitais, sistemas de segurança electrónica e energia solar, com páginas Home, Serviços, Sobre Nós e Contactos. Visual claro, branco e azul suave, corporativo.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt"
      className={`${inter.variable} ${montserrat.variable} antialiased`}
    >
      <body>
        <Icons />
        {children}
      </body>
    </html>
  );
}
