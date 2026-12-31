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
      const root = sectionRef.current;

      gsap.from(root.querySelectorAll('.sonex-design-reveal'), {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: root,
          start: 'top 76%',
          once: true,
        },
      });

      const divider = root.querySelector('.sonex-design-section__divider');
      if (divider) {
        gsap.from(divider, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: divider,
            start: 'top 86%',
            once: true,
          },
        });
      }

      const headphones = root.querySelectorAll(
        '.sonex-design-section__headphone-item'
      );
      if (headphones.length) {
        gsap.from(headphones, {
          y: 36,
          scale: 0.94,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: headphones[0],
            start: 'top 86%',
            once: true,
          },
        });
      }

      const swatches = root.querySelectorAll('.sonex-design-section__swatch');
      if (swatches.length) {
        gsap.from(swatches, {
          scale: 0.9,
          opacity: 0,
          duration: 0.55,
          stagger: 0.12,
          ease: 'back.out(1.4)',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: swatches[0],
            start: 'top 86%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const productBlock = (
    <div
      className={`sonex-design-section__product sonex-design-reveal${
        data.swapBottomRow ? ' sonex-design-section__product--right' : ''
      }`}
    >
      <h3 className="sonex-design-section__heading">
        {data.productDesign.title}
      </h3>

      {data.productDesign.customVehicles ? (
        <ul className="sonex-design-section__vehicles">
          {data.productDesign.customVehicles.map((vehicle) => (
            <li
              key={vehicle.id}
              className={`sonex-design-section__vehicle sonex-design-section__vehicle--${vehicle.variant}`}
            >
              <img
                src={vehicle.image}
                alt={vehicle.alt}
                className="sonex-design-section__vehicle-img"
                loading="lazy"
              />
            </li>
          ))}
        </ul>
      ) : data.productDesign.singleImage ? (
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
  );

  const colorBlock = (
    <div
      className={`sonex-design-section__color sonex-design-reveal${
        data.swapBottomRow ? ' sonex-design-section__color--left' : ''
      }`}
    >
      <h3 className="sonex-design-section__heading">{data.usedColor.title}</h3>
      <div
        className={`sonex-design-section__swatches${
          data.usedColor.fixedSwatchBox
            ? ' sonex-design-section__swatches--fixed'
            : ''
        }`}
        style={
          data.usedColor.fixedSwatchBox
            ? undefined
            : {
                gridTemplateColumns: `repeat(${data.usedColor.swatches.length}, minmax(0, 1fr))`,
              }
        }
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
  );

  return (
    <section
      id={data.id}
      ref={sectionRef}
      className={`sonex-design-section${
        data.centerContent ? ' sonex-design-section--centered' : ''
      }`}
      style={{
        ...(data.bgImage ? { backgroundImage: `url(${data.bgImage})` } : {}),
        ...(data.fontColor ? { '--sonex-font-color': data.fontColor } : {}),
      }}
      aria-labelledby={`${data.id}-heading`}
    >
      <div className="grid-container sonex-design-section__grid">
        {data.category &&
          (data.sectionSubtitle ? (
            <div className="sonex-design-section__header sonex-design-reveal">
              <h2 className="sonex-design-section__system-title">
                {data.category}
              </h2>
              <p className="sonex-design-section__system-subtitle">
                {data.sectionSubtitle}
              </p>
            </div>
          ) : (
            <p className="sonex-design-section__category sonex-design-reveal">
              {data.category}
            </p>
          ))}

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
          {!data.hideDivider && (
            <div
              className={`sonex-design-section__divider${
                data.fontColor ? ' sonex-design-section__divider--light' : ''
              }`}
              aria-hidden="true"
            />
          )}
        </div>

        <div className="sonex-design-section__typography sonex-design-reveal">
          <h3 className="sonex-design-section__heading">
            {data.typography.title}
          </h3>
          {data.typography.typoText ? (
            <p
              className="sonex-design-section__typo-text"
              style={{ fontFamily: data.typography.typoFont }}
            >
              {data.typography.typoText}
            </p>
          ) : (
            <img
              src={data.typography.typoImage}
              alt={data.typography.typoAlt || '타이포그래피 로고'}
              className="sonex-design-section__typo-img"
              loading="lazy"
            />
          )}
          <div className="sonex-design-section__paragraphs">
            {data.typography.paragraphs.map((line, idx) => (
              <p key={idx} className="sonex-design-section__body">
                {line}
              </p>
            ))}
          </div>
        </div>

        {/* 하단 행: swapBottomRow 여부에 따라 좌/우 순서 결정 */}
        {data.swapBottomRow ? (
          <>
            {colorBlock}
            {productBlock}
          </>
        ) : (
          <>
            {productBlock}
            {colorBlock}
          </>
        )}
      </div>
    </section>
  );
}

export default ProjectDesignSection;
