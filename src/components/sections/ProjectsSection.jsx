import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolioData';
import './ProjectsSection.css';

gsap.registerPlugin(ScrollTrigger);

function ProjectsSection() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardRefs = useRef([]);
  const { whatIMadeSection } = portfolioData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );

      // 스크롤에 따라 위 행(SONEX, AUREN)부터 아래 행(MELLOWAY, OVEL)까지 차례대로 페이드업
      cardRefs.current.filter(Boolean).forEach((card, idx) => {
        gsap.fromTo(
          card,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            delay: (idx % 2) * 0.14,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id={whatIMadeSection.id}
      ref={sectionRef}
      className="projects-section"
      aria-labelledby="projects-heading"
    >
      <div className="grid-container">
        <h2
          id="projects-heading"
          ref={titleRef}
          className="projects-section__title"
        >
          {whatIMadeSection.title}
        </h2>

        <div className="projects-section__grid">
          {whatIMadeSection.cards.map((card, idx) => (
            <Link
              key={card.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              to={card.to}
              className="project-card"
              style={{ background: card.fallbackBg }}
              aria-label={`${card.title} 상세 페이지로 이동`}
            >
              <img
                src={card.bgImage}
                alt={`${card.title} 프로젝트 배경`}
                className="project-card__bg-img"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="project-card__overlay" aria-hidden="true" />

              <div className="project-card__content">
                <span className="project-card__work-type">{card.workType}</span>

                <div className="project-card__bottom">
                  <h3
                    className="project-card__title"
                    style={{
                      fontFamily: card.titleFont,
                      fontWeight: card.titleWeight,
                    }}
                  >
                    {card.title}
                  </h3>

                  <p className="project-card__label">{card.overviewTitle}</p>
                  <p className="project-card__description">
                    {card.description}
                  </p>

                  <dl className="project-card__meta">
                    <div className="project-card__meta-row">
                      <dt className="project-card__label">PERIOD</dt>
                      <dd className="project-card__meta-value">{card.period}</dd>
                    </div>
                    <div className="project-card__meta-row">
                      <dt className="project-card__label">PROCESS</dt>
                      <dd className="project-card__meta-value">
                        {card.process}
                      </dd>
                    </div>
                    <div className="project-card__meta-row project-card__meta-row--program">
                      <dt className="project-card__label">PROGRAM</dt>
                      <dd className="project-card__program-icons">
                        {whatIMadeSection.programIcons.map((iconItem) => (
                          <img
                            key={iconItem.id}
                            src={iconItem.icon}
                            alt={iconItem.label}
                            title={iconItem.label}
                            className={`project-card__program-icon${
                              iconItem.isWhite
                                ? ' project-card__program-icon--white'
                                : ''
                            }`}
                          />
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
