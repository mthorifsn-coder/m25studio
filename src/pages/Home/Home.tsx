import { Hero } from '../../sections/Hero/Hero';
import { About } from '../../sections/About/About';
import { Works } from '../../sections/Works/Works';
import { Expertise } from '../../sections/Expertise/Expertise';
import { Journey } from '../../sections/Journey/Journey';
import { Contact } from '../../sections/Contact/Contact';
import { Navigation } from '../../components/navigation/Navigation';
import { Footer } from '../../components/common/Footer';

export function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <main id="main-content" role="main">
        <Hero />
        <About />
        <Works />
        <Expertise />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}