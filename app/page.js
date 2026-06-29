import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Offerings from './components/Offerings';
import WhyUs from './components/WhyUs';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Offerings />
      <WhyUs />
      <Events />
      <Gallery />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
