import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolioData';
import './SonexOutputSection.css';

gsap.registerPlugin(ScrollTrigger);

function SonexOutputSection({ data = portfolioData.sonexOutputSection }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current.querySelectorAll('.sonex-output-reveal'), {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id={data.id}
      ref={sectionRef}
      className="sonex-output-section"
      aria-labelledby={`${data.id}-heading`}
    >
      <div className="grid-container">
        <div className="sonex-output-section__header sonex-output-reveal">
          <h2 id={`${data.id}-heading`} className="sonex-output-section__title">
            {data.title}
          </h2>
          <p className="sonex-output-section__subtitle">{data.subtitle}</p>
        </div>

        <div className="sonex-output-section__media sonex-output-reveal">
          <img
            src={data.image}
            alt={data.alt}
            className="sonex-output-section__img"
            onLoad={() => ScrollTrigger.refresh()}
          />
        </div>
      </div>
    </section>
  );
}

export default SonexOutputSection;
