import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolioData';
import './SonexClosingSection.css';

gsap.registerPlugin(ScrollTrigger);

function SonexClosingSection({ data = portfolioData.sonexClosingSection }) {
  const sectionRef = useRef(null);
  const browserRef = useRef(null);
  const mockupRef = useRef(null);
  const captionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          once: true,
        },
      });

      tl.from(browserRef.current, {
        y: 36,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
        .from(
          mockupRef.current,
          {
            x: -28,
            y: 40,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        )
        .from(
          captionRef.current,
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          '-=0.4'
        );

      // 전경 목업 미세 패럴랙스
      gsap.to(mockupRef.current, {
        y: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id={data.id}
      ref={sectionRef}
      className="sonex-closing-section"
      aria-label="프로젝트 마무리 쇼케이스"
    >
      <div className="grid-container sonex-closing-section__grid">
        <div ref={browserRef} className="sonex-closing-section__browser">
          <img
            src={data.browserImage.src}
            alt={data.browserImage.alt}
            className="sonex-closing-section__browser-img"
            onLoad={() => ScrollTrigger.refresh()}
          />
        </div>

        <div ref={mockupRef} className="sonex-closing-section__mockup">
          <img
            src={data.mockupImage.src}
            alt={data.mockupImage.alt}
            className="sonex-closing-section__mockup-img"
            onLoad={() => ScrollTrigger.refresh()}
          />
        </div>

        <p ref={captionRef} className="sonex-closing-section__caption">
          {data.caption}
        </p>
      </div>
    </section>
  );
}

export default SonexClosingSection;
