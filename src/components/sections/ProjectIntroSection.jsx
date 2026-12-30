import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './SonexSection.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * 프로젝트 소개 섹션 공통 컴포넌트 (SONEX, AUREN 등 동일 레이아웃 재사용)
 */
function ProjectIntroSection({ data }) {
  const sectionRef = useRef(null);
  const productRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 서브페이지 최상단 KV이므로 ScrollTrigger 없이 마운트 즉시 순차 페이드업
      gsap.fromTo(
        sectionRef.current.querySelectorAll('.sonex-reveal'),
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      if (data.productImage && productRef.current) {
        gsap.fromTo(
          productRef.current,
          { y: 10, rotation: -0.8 },
          {
            y: -22,
            rotation: 0.8,
            duration: 2.1,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );

        // 스크롤에 따른 미세 패럴랙스 깊이감
        gsap.to(sectionRef.current.querySelector('.sonex-section__visual-col'), {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [data.productImage]);

  return (
    <section
      id={data.id}
      ref={sectionRef}
      className="sonex-section"
      style={{
        backgroundImage: `url(${data.bgImage})`,
        ...(data.fontColor ? { '--sonex-font-color': data.fontColor } : {}),
      }}
      aria-labelledby={`${data.id}-heading`}
    >
      <div className="grid-container sonex-section__grid">
        {/* 좌측 프로젝트 설명 영역 */}
        <div className="sonex-section__info-col">
          <p className="sonex-section__category sonex-reveal">
            {data.category}
          </p>

          <h2
            id={`${data.id}-heading`}
            className="sonex-section__logo-wrap sonex-reveal"
          >
            {data.logo ? (
              <img
                src={data.logo}
                alt={data.logoAlt || '브랜드 로고'}
                className="sonex-section__logo"
                loading="lazy"
              />
            ) : (
              <span
                className="sonex-section__title-text"
                style={{ fontFamily: data.titleFont }}
              >
                {data.titleText}
              </span>
            )}
          </h2>

          <h3 className="sonex-section__overview-title sonex-reveal">
            {data.overviewTitle}
          </h3>
          <p className="sonex-section__overview-text sonex-reveal">
            {data.overviewText}
          </p>

          <div className="sonex-section__actions sonex-reveal">
            {data.links.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="sonex-section__btn"
                style={
                  data.btnBorderColor
                    ? { borderColor: data.btnBorderColor }
                    : undefined
                }
                target={link.href !== '#' ? '_blank' : undefined}
                rel={link.href !== '#' ? 'noopener noreferrer' : undefined}
              >
                {link.label}
              </a>
            ))}
          </div>

          <dl className="sonex-section__meta sonex-reveal">
            {data.periodTitle && (
              <div className="sonex-section__meta-row sonex-section__meta-row--period">
                <dt className="sonex-section__meta-label">{data.periodTitle}</dt>
                <dd className="sonex-section__meta-value">{data.periodText}</dd>
              </div>
            )}
            <div className="sonex-section__meta-row">
              <dt className="sonex-section__meta-label">{data.processTitle}</dt>
              <dd className="sonex-section__meta-value">{data.processText}</dd>
            </div>
            <div className="sonex-section__meta-row sonex-section__meta-row--program">
              <dt className="sonex-section__meta-label">{data.programTitle}</dt>
              <dd className="sonex-section__program-list">
                {data.programIcons.map((item) => (
                  <img
                    key={item.id}
                    src={item.icon}
                    alt={item.label}
                    title={item.label}
                    className={`sonex-section__program-icon${
                      data.whiteProgramIcons && item.isWhite
                        ? ' sonex-section__program-icon--white'
                        : ''
                    }`}
                  />
                ))}
              </dd>
            </div>
          </dl>
        </div>

        {/* 우측 제품 비주얼 (productImage가 있을 때만 렌더링) */}
        {data.productImage && (
          <div className="sonex-section__visual-col sonex-reveal">
            <img
              ref={productRef}
              src={data.productImage}
              alt={data.productAlt || '제품 이미지'}
              className="sonex-section__product-img"
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default ProjectIntroSection;
