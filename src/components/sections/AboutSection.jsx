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
    let unlockScroll = null;

    const ctx = gsap.context(() => {
      const root = sectionRef.current;

      // 타이틀(.about-section__title)은 별도 애니메이션 없이 고정
      const step1 = root.querySelectorAll(
        '.about-section__avatar-wrap, .about-section__contact-list'
      );
      const step2 = root.querySelectorAll(
        '.about-section__catchphrase, .about-section__bio'
      );
      const step3 = root.querySelectorAll(
        '.about-section__info-grid, .about-section__bottom-info'
      );

      gsap.set([step1, step2, step3], { y: 40, opacity: 0 });

      const lockScrollTemporarily = () => {
        const prevent = (e) => e.preventDefault();
        const preventKeys = (e) => {
          if (
            ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Space', ' '].includes(
              e.key
            )
          ) {
            e.preventDefault();
          }
        };
        window.addEventListener('wheel', prevent, { passive: false });
        window.addEventListener('touchmove', prevent, { passive: false });
        window.addEventListener('keydown', preventKeys, { passive: false });

        return () => {
          window.removeEventListener('wheel', prevent);
          window.removeEventListener('touchmove', prevent);
          window.removeEventListener('keydown', preventKeys);
        };
      };

      const tl = gsap.timeline({
        paused: true,
        defaults: {
          duration: 0.95,
          ease: 'power3.out',
        },
        onComplete: () => {
          if (unlockScroll) {
            unlockScroll();
            unlockScroll = null;
          }
        },
        onReverseComplete: () => {
          if (unlockScroll) {
            unlockScroll();
            unlockScroll = null;
          }
        },
      });

      // 1단계: 사진 + 인적사항(NAME/CALL/Email) 동시 페이드업
      tl.to(step1, { y: 0, opacity: 1 })
        // 2단계: 메인 카피 + 디스크립션 동시 페이드업
        .to(step2, { y: 0, opacity: 1 }, '-=0.25')
        // 3단계: 교육, 경험, 자격증, 스킬 한 번에 페이드업 (스킬 아이콘 개별 애니메이션 없음)
        .to(step3, { y: 0, opacity: 1 }, '-=0.25');

      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        onEnter: () => {
          // 해시 이동 등으로 이미 섹션을 지나친 경우가 아닐 때만 재생 중 스크롤 고정
          if (Math.abs(root.getBoundingClientRect().top) < 120) {
            if (unlockScroll) unlockScroll();
            unlockScroll = lockScrollTemporarily();
          }
          tl.timeScale(1).play();
        },
        onLeaveBack: () => {
          if (unlockScroll) {
            unlockScroll();
            unlockScroll = null;
          }
          tl.timeScale(2.5).reverse();
        },
      });
    }, sectionRef);

    return () => {
      if (unlockScroll) unlockScroll();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about-section"
      aria-labelledby="about-heading"
    >
      <div className="grid-container about-section__grid">
        <h2 id="about-heading" className="about-section__title about-reveal">
          {about.title}
        </h2>

        {/* 상단 좌측: 프로필 사진 (342×430) */}
        <div className="about-section__avatar-wrap about-reveal">
          <div className="about-section__avatar-shape">
            <img
              src={about.profileImage}
              alt="정라라 프로필 사진"
              className="about-section__avatar-img"
            />
          </div>
        </div>

        {/* 상단 우측: 캐치프레이즈, 소개글, EDUCATION & EXPERIENCE */}
        <div className="about-section__top-content">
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
          </div>
        </div>

        {/* 하단 좌측: NAME / CALL / Email (LISENCE, SKILLS와 수평 정렬) */}
        <dl className="about-section__contact-list about-reveal">
          {about.contactInfo.map((item) => (
            <div
              key={item.label}
              className="about-section__contact-row"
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

        {/* 하단 우측: LISENCE & SKILLS (NAME과 수평 정렬) */}
        <div className="about-section__bottom-info">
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
    </section>
  );
}

export default AboutSection;
