import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolioData';
import './AboutSection.css';

gsap.registerPlugin(ScrollTrigger);

function AboutSection() {
  const sectionRef = useRef(null);
  const { about } = portfolioData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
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
      id="about"
      ref={sectionRef}
      className="about-section"
      aria-labelledby="about-heading"
    >
      <div className="grid-container">
        <h2 id="about-heading" className="about-section__title about-reveal">
          {about.title}
        </h2>

        {/* 좌측 사각 프로필 도형 (342×395) & 기본 정보 */}
        <div className="about-section__profile-col about-reveal">
          <div
            className="about-section__avatar-shape"
            role="img"
            aria-label="프로필 이미지 영역"
          />

          <dl className="about-section__contact-list">
            {about.contactInfo.map((item) => (
              <div
                key={item.label}
                className="about-section__contact-row"
                style={{ gap: `${item.gap}px` }}
              >
                <dt className="about-section__contact-label">{item.label}</dt>
                <dd>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="about-section__contact-value"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="about-section__contact-value">
                      {item.value}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 우측 소개글 & 2×2 정보 그리드 */}
        <div className="about-section__content-col">
          <h3 className="about-section__catchphrase about-reveal">
            {about.catchphrase}
          </h3>

          <div className="about-section__bio about-reveal">
            {about.paragraphs.map((text, idx) => (
              <p key={idx} className="about-section__paragraph">
                {text}
              </p>
            ))}
          </div>

          <div className="about-section__info-grid">
            {/* EDUCATION */}
            <article className="about-reveal">
              <h4 className="about-section__info-heading">
                {about.education.title}
              </h4>
              <p className="about-section__period">{about.education.period}</p>
              <p className="about-section__detail">{about.education.detail}</p>
            </article>

            {/* EXPERIENCE */}
            <article className="about-reveal">
              <h4 className="about-section__info-heading">
                {about.experience.title}
              </h4>
              <p className="about-section__period">{about.experience.period}</p>
              <p className="about-section__detail">{about.experience.detail}</p>
            </article>

            {/* LISENCE */}
            <article className="about-reveal">
              <h4 className="about-section__info-heading">
                {about.licence.title}
              </h4>
              <ul className="about-section__list">
                {about.licence.items.map((item) => (
                  <li key={item} className="about-section__list-item">
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            {/* SKILLS */}
            <article className="about-reveal">
              <h4 className="about-section__info-heading">
                {about.skills.title}
              </h4>
              <ul className="about-section__skills-row">
                {about.skills.items.map((skill) => (
                  <li
                    key={skill.id}
                    className="about-section__skill-item"
                    title={skill.label}
                  >
                    <img
                      src={skill.icon}
                      alt={skill.label}
                      className="about-section__skill-icon"
                      loading="lazy"
                    />
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
