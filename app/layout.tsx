import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Icons from "./components/Icons";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { LanguageProvider } from "./components/LanguageProvider";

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
  metadataBase: new URL("https://umzero.co.mz"),
  title: "UmZero | Engenharia e Tecnologia",
  description:
    "Website institucional da UmZero, empresa moçambicana de engenharia e tecnologia. Apresenta soluções digitais, sistemas de segurança electrónica e energia solar, com páginas Home, Serviços, Sobre Nós e Contactos. Visual claro, branco e azul suave, corporativo.",
  openGraph: {
    title: "UmZero | Engenharia e Tecnologia",
    description:
      "Soluções integradas de engenharia e tecnologia para um futuro mais conectado.",
    images: ["/images/camera.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt"
      className={`${inter.variable} ${montserrat.variable} antialiased`}
    >
      <body>
        <Icons />
        <LanguageProvider>
          <Header />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
