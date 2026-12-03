import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Lenis from 'lenis';
import { useEffect } from 'react';
import { TranslationProvider } from './hooks/useTranslation';
import { Home } from './pages/Home/Home';
import { ProjectDetail } from './pages/ProjectDetail/ProjectDetail';
import './styles/globals.css';

function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      smooth: true,
      lerp: 0.1,
      duration: 1.2,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

function App() {
  return (
    <LenisProvider>
      <TranslationProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/works/:id" element={<ProjectDetail />} />
            <Route path="/about" element={<Home />} />
            <Route path="/expertise" element={<Home />} />
            <Route path="/contact" element={<Home />} />
          </Routes>
        </BrowserRouter>
      </TranslationProvider>
    </LenisProvider>
  );
}

export default App;