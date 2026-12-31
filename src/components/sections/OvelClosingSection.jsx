import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolioData';
import './OvelClosingSection.css';

gsap.registerPlugin(ScrollTrigger);

function OvelClosingSection() {
  const sectionRef = useRef(null);
  const { ovelClosingSection } = portfolioData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const root = sectionRef.current;

      gsap.from(root.querySelectorAll('.ovel-closing-reveal'), {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: root,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id={ovelClosingSection.id}
      ref={sectionRef}
      className="ovel-closing-section"
      aria-label="OVEL 프로젝트 마무리"
    >
      <div className="grid-container ovel-closing-section__grid">
        <div className="ovel-closing-section__mockup-col ovel-closing-reveal">
          <img
            src={ovelClosingSection.mockupImage}
            alt={ovelClosingSection.mockupAlt}
            className="ovel-closing-section__mockup-img"
            loading="lazy"
          />
        </div>

        <div className="ovel-closing-section__text-col ovel-closing-reveal">
          <p className="ovel-closing-section__text">
            {ovelClosingSection.closingText}
          </p>
        </div>
      </div>
    </section>
  );
}

export default OvelClosingSection;
