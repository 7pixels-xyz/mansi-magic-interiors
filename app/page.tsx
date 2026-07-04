import Header from "./components/Header";
import Hero from "./components/Hero";
import Manifesto from "./components/Manifesto";
import Services from "./components/Services";
import HorizontalGallery from "./components/HorizontalGallery";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Manifesto />
      <Services />
      <HorizontalGallery />
      <Footer />
    </main>
  );
}
