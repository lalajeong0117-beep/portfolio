import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolioData';
import './SonexDevicesSection.css';

gsap.registerPlugin(ScrollTrigger);

function SonexDevicesSection({ data = portfolioData.sonexDevicesSection }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const root = sectionRef.current;

      gsap.from(root.querySelector('.sonex-devices-section__header'), {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: root,
          start: 'top 78%',
          once: true,
        },
      });

      const deviceConfigs = [
        { selector: '.sonex-device--pc', from: { y: 40, scale: 0.97 }, parallaxY: -12 },
        { selector: '.sonex-device--notebook', from: { x: -24, y: 36 }, parallaxY: -22 },
        { selector: '.sonex-device--tablet', from: { y: 44 }, parallaxY: -28 },
        { selector: '.sonex-device--mobile', from: { x: 24, y: 32 }, parallaxY: -36 },
      ];

      // 4종 디바이스 계층별 순차 등장
      const devicesTl = gsap.timeline({
        scrollTrigger: {
          trigger: root.querySelector('.sonex-devices-section__stage'),
          start: 'top 82%',
          once: true,
        },
      });

      deviceConfigs.forEach((cfg, idx) => {
        const el = root.querySelector(cfg.selector);
        if (!el) return;

        devicesTl.from(
          el,
          {
            ...cfg.from,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          idx * 0.12
        );

        // 스크롤에 따른 전·후면 레이어 패럴랙스
        gsap.to(el, {
          y: cfg.parallaxY,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id={data.id}
      ref={sectionRef}
      className="sonex-devices-section"
      aria-labelledby={`${data.id}-heading`}
    >
      <div className="grid-container sonex-devices-section__grid">
        <div className="sonex-devices-section__header sonex-devices-reveal">
          <h2 id={`${data.id}-heading`} className="sonex-devices-section__title">
            {data.title}
          </h2>
          <p className="sonex-devices-section__subtitle">{data.subtitle}</p>
        </div>

        <div className="sonex-devices-section__stage">
          {data.devices.map((device) => (
            <figure
              key={device.id}
              className={`sonex-device sonex-device--${device.id} sonex-devices-reveal`}
            >
              {device.id === 'pc' && (
                <figcaption className="sonex-device__label">
                  {device.label}
                </figcaption>
              )}

              <img
                src={device.image}
                alt={device.alt}
                className="sonex-device__img"
                loading="lazy"
              />

              {device.id !== 'pc' && (
                <figcaption className="sonex-device__label">
                  {device.label}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SonexDevicesSection;
