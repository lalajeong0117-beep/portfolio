import { Component, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Footer from '@/components/layout/Footer';
import Home from '@/pages/Home';
import SonexDetailPage from '@/pages/SonexDetailPage';
import AurenDetailPage from '@/pages/AurenDetailPage';
import MellowayDetailPage from '@/pages/MellowayDetailPage';
import OvelDetailPage from '@/pages/OvelDetailPage';
import NotFound from '@/pages/NotFound';

gsap.registerPlugin(ScrollTrigger);

if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

class RouteErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
          <p style={{ marginBottom: '1rem' }}>
            페이지를 불러오는 중 문제가 발생했습니다.
          </p>
          <button
            type="button"
            onClick={() => window.location.assign('/')}
            style={{
              padding: '8px 20px',
              borderRadius: '9999px',
              border: '1px solid #cdcdcd',
              background: 'transparent',
              cursor: 'pointer',
            }}
          >
            홈으로 돌아가기
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function ScrollManager({ lenisRef }) {
  const { pathname, hash } = useLocation();

  // 자식 useEffect(ScrollTrigger 생성)보다 먼저 스크롤 위치를 초기화
  useLayoutEffect(() => {
    const lenis = lenisRef.current;

    if (hash) {
      const scrollToHash = () => {
        const target = document.querySelector(hash);
        if (!target) return;
        if (lenis) {
          lenis.scrollTo(target, { offset: 0, immediate: true, force: true });
        } else {
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
        ScrollTrigger.update();
      };

      scrollToHash();

      const rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        scrollToHash();
      });

      return () => window.cancelAnimationFrame(rafId);
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    }
    window.scrollTo(0, 0);

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [pathname, hash, lenisRef]);

  return null;
}

function App() {
  const [isDark, setIsDark] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      isDark ? 'dark' : 'light'
    );
  }, [isDark]);

  // Lenis 스무스 스크롤 & GSAP ScrollTrigger 동기화
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div className="app-wrapper">
      <ScrollManager lenisRef={lenisRef} />
      <main>
        <RouteErrorBoundary key={useLocation().pathname}>
          <Routes>
            <Route
              path="/"
              element={
                <Home isDark={isDark} onToggleTheme={handleToggleTheme} />
              }
            />
            <Route path="/projects/sonex" element={<SonexDetailPage />} />
            <Route path="/projects/auren" element={<AurenDetailPage />} />
            <Route path="/projects/melloway" element={<MellowayDetailPage />} />
            <Route path="/projects/ovel" element={<OvelDetailPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </RouteErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}

export default App;
