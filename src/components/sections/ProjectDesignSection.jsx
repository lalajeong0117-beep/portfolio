import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './SonexDesignSection.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * 프로젝트 디자인 시스템 섹션 공통 컴포넌트 (SONEX, AUREN 등 동일 레이아웃 재사용)
 */
function ProjectDesignSection({ data }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current.querySelectorAll('.sonex-design-reveal'), {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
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
      className="sonex-design-section"
      style={{ backgroundImage: `url(${data.bgImage})` }}
      aria-labelledby={`${data.id}-heading`}
    >
      <div className="grid-container sonex-design-section__grid">
        <p className="sonex-design-section__category sonex-design-reveal">
          {data.category}
        </p>

        {/* 상단 행: DESGIN CONCEPT (좌) & TYPOGRAPHY (우) */}
        <div className="sonex-design-section__concept sonex-design-reveal">
          <h2
            id={`${data.id}-heading`}
            className="sonex-design-section__heading"
          >
            {data.designConcept.title}
          </h2>
          <div className="sonex-design-section__paragraphs">
            {data.designConcept.paragraphs.map((line, idx) => (
              <p key={idx} className="sonex-design-section__body">
                {line}
              </p>
            ))}
          </div>
          <div className="sonex-design-section__divider" aria-hidden="true" />
        </div>

        <div className="sonex-design-section__typography sonex-design-reveal">
          <h3 className="sonex-design-section__heading">
            {data.typography.title}
          </h3>
          <img
            src={data.typography.typoImage}
            alt={data.typography.typoAlt || '타이포그래피 로고'}
            className="sonex-design-section__typo-img"
            loading="lazy"
          />
          <div className="sonex-design-section__paragraphs">
            {data.typography.paragraphs.map((line, idx) => (
              <p key={idx} className="sonex-design-section__body">
                {line}
              </p>
            ))}
          </div>
        </div>

        {/* 하단 행: PRODUCT DESIGN (좌) & USED COLOR (우) */}
        <div className="sonex-design-section__product sonex-design-reveal">
          <h3 className="sonex-design-section__heading">
            {data.productDesign.title}
          </h3>

          {data.productDesign.singleImage ? (
            <img
              src={data.productDesign.singleImage}
              alt={data.productDesign.singleAlt || '제품 이미지'}
              className="sonex-design-section__single-product"
              loading="lazy"
            />
          ) : (
            <ul className="sonex-design-section__headphones">
              {data.productDesign.items.map((item) => (
                <li
                  key={item.id}
                  className="sonex-design-section__headphone-item"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="sonex-design-section__headphone-img"
                    loading="lazy"
                  />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="sonex-design-section__color sonex-design-reveal">
          <h3 className="sonex-design-section__heading">
            {data.usedColor.title}
          </h3>
          <div
            className="sonex-design-section__swatches"
            style={{
              gridTemplateColumns: `repeat(${data.usedColor.swatches.length}, minmax(0, 1fr))`,
            }}
          >
            {data.usedColor.swatches.map((swatch) => (
              <div
                key={swatch.hex}
                className="sonex-design-section__swatch"
                style={{
                  backgroundColor: swatch.bg,
                  color: swatch.text,
                  border: swatch.border,
                }}
              >
                {swatch.hex}
              </div>
            ))}
          </div>
          <p className="sonex-design-section__body">{data.usedColor.caption}</p>
        </div>
      </div>
    </section>
  );
}

export default ProjectDesignSection;
