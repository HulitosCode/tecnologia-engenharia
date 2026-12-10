import Header from "./components/Header";
import Home from "./components/Home";
import Services from "./components/Services";
import AboutUs from "./components/AboutUs";
import Contact from "./components/Contact";
import Cta from "./components/Cta";
import Footer from "./components/Footer";
import { LanguageProvider } from "./components/LanguageProvider";

export default function Page() {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <Home />
        <Services />
        <AboutUs />
        <Contact />
        <Cta />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
