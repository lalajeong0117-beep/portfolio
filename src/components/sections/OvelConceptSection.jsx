import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolioData';
import './OvelConceptSection.css';

gsap.registerPlugin(ScrollTrigger);

function OvelConceptSection() {
  const sectionRef = useRef(null);
  const { ovelConceptSection } = portfolioData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const root = sectionRef.current;

      gsap.from(root.querySelectorAll('.ovel-concept-reveal'), {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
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
      id={ovelConceptSection.id}
      ref={sectionRef}
      className="ovel-concept-section"
      aria-labelledby="ovel-concept-heading"
    >
      <div className="grid-container ovel-concept-section__grid">
        {/* 좌측 CONCEPT EXPLAIN & KEY CONCEPT */}
        <div className="ovel-concept-section__text-col">
          <div className="ovel-concept-section__block ovel-concept-reveal">
            <h2
              id="ovel-concept-heading"
              className="ovel-concept-section__title"
            >
              {ovelConceptSection.conceptTitle}
            </h2>
            <p className="ovel-concept-section__body">
              {ovelConceptSection.conceptBody}
            </p>
          </div>

          <div className="ovel-concept-section__block ovel-concept-section__block--key ovel-concept-reveal">
            <h3 className="ovel-concept-section__title">
              {ovelConceptSection.keyConceptTitle}
            </h3>
            <p className="ovel-concept-section__body">
              {ovelConceptSection.keyConceptBody}
            </p>
          </div>
        </div>

        {/* 우측 상세페이지 세로 3열 이미지 */}
        <div className="ovel-concept-section__strips-col ovel-concept-reveal">
          {ovelConceptSection.images.map((item) => (
            <img
              key={item.id}
              src={item.src}
              alt={item.alt}
              className="ovel-concept-section__strip-img"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default OvelConceptSection;
