import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolioData';
import './OvelUserFlowSection.css';

gsap.registerPlugin(ScrollTrigger);

function OvelUserFlowSection() {
  const sectionRef = useRef(null);
  const { ovelUserFlowSection } = portfolioData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const root = sectionRef.current;

      gsap.from(root.querySelectorAll('.ovel-flow-reveal'), {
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
      id={ovelUserFlowSection.id}
      ref={sectionRef}
      className="ovel-userflow-section"
      aria-labelledby="ovel-userflow-heading"
    >
      <div className="grid-container ovel-userflow-section__grid">
        {/* 좌측 USER FLOW 4단계 */}
        <div className="ovel-userflow-section__flow-col">
          <h2
            id="ovel-userflow-heading"
            className="ovel-userflow-section__title ovel-flow-reveal"
          >
            {ovelUserFlowSection.title}
          </h2>
          <p className="ovel-userflow-section__subtitle ovel-flow-reveal">
            {ovelUserFlowSection.subtitle}
          </p>

          <ol className="ovel-userflow-section__steps">
            {ovelUserFlowSection.steps.map((step, idx) => (
              <li
                key={step.title}
                className="ovel-userflow-section__step-item ovel-flow-reveal"
              >
                <div className="ovel-userflow-section__card">
                  <h3 className="ovel-userflow-section__card-title">
                    {step.title}
                  </h3>
                  <p className="ovel-userflow-section__card-desc">
                    {step.description}
                  </p>
                </div>
                {idx < ovelUserFlowSection.steps.length - 1 && (
                  <span
                    className="ovel-userflow-section__arrow"
                    aria-hidden="true"
                  >
                    ∨
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>

        {/* 중앙 모바일 목업 */}
        <div className="ovel-userflow-section__mockup-col ovel-flow-reveal">
          <img
            src={ovelUserFlowSection.mockupImage}
            alt="OVEL 모바일 상세페이지 목업"
            className="ovel-userflow-section__mockup-img"
          />
        </div>

        {/* 우측 상세페이지 세로 2열 이미지 */}
        <div className="ovel-userflow-section__strips-col ovel-flow-reveal">
          <img
            src={ovelUserFlowSection.scrollImage1}
            alt="OVEL 상세페이지 시안 1"
            className="ovel-userflow-section__strip-img"
          />
          <img
            src={ovelUserFlowSection.scrollImage2}
            alt="OVEL 상세페이지 시안 2"
            className="ovel-userflow-section__strip-img"
          />
        </div>
      </div>
    </section>
  );
}

export default OvelUserFlowSection;
