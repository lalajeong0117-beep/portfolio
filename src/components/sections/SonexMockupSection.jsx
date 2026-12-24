import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AutoScrollMonitor from '@/components/ui/AutoScrollMonitor';
import { portfolioData } from '@/data/portfolioData';
import './SonexMockupSection.css';

gsap.registerPlugin(ScrollTrigger);

function SonexMockupSection() {
  const sectionRef = useRef(null);
  const { sonexMockupSection } = portfolioData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.sonex-mockup-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id={sonexMockupSection.id}
      ref={sectionRef}
      className="sonex-mockup-section"
      style={{ backgroundImage: `url(${sonexMockupSection.bgImage})` }}
      aria-label="SONEX 웹사이트 상세 목업 쇼케이스"
    >
      <div className="grid-container sonex-mockup-section__grid">
        <div className="sonex-mockup-section__archive-col sonex-mockup-reveal">
          <img
            src={sonexMockupSection.archiveImage.src}
            alt={sonexMockupSection.archiveImage.alt}
            className="sonex-mockup-section__archive-img"
            loading="lazy"
          />
        </div>

        <div className="sonex-mockup-section__esg-col sonex-mockup-reveal">
          <img
            src={sonexMockupSection.esgImage.src}
            alt={sonexMockupSection.esgImage.alt}
            className="sonex-mockup-section__esg-img"
            loading="lazy"
          />
        </div>

        <div className="sonex-mockup-section__imac-col sonex-mockup-reveal">
          <div className="sonex-mockup-section__imac-frame">
            <img
              src={sonexMockupSection.imacImage.src}
              alt={sonexMockupSection.imacImage.alt}
              className="sonex-mockup-section__imac-img"
            />
            <div className="sonex-mockup-section__imac-screen">
              <AutoScrollMonitor
                frameless
                imageSrc={sonexMockupSection.screenImage}
                siteUrl={sonexMockupSection.siteUrl}
                alt="SONEX 웹사이트 자동 스크롤 미리보기"
                duration={18}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SonexMockupSection;
