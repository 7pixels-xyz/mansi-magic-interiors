import Header from "./components/Header";
import Hero from "./components/Hero";
import OriginStory from "./components/OriginStory";
import Manifesto from "./components/Manifesto";
import TheCraft from "./components/TheCraft";
import Services from "./components/Services";
import HorizontalGallery from "./components/HorizontalGallery";
import TheFounder from "./components/TheFounder";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main style={{ background: '#1A1A1A' }}>
      <Header />
      <Hero />
      <OriginStory />
      <Manifesto />
      <TheCraft />
      <Services />
      <HorizontalGallery />
      <TheFounder />
      <Footer />
    </main>
  );
}
