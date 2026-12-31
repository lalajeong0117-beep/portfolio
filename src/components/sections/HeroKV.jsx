import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolioData';
import './HeroKV.css';

gsap.registerPlugin(ScrollTrigger);

function HeroKV() {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const sliderRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const { kvSlides } = portfolioData;

  useEffect(() => {
    let intervalId = null;

    const ctx = gsap.context(() => {
      const heroEl = heroRef.current;
      const headlineEl = headlineRef.current;
      const tokens = headlineEl.querySelectorAll('.hero-reveal');

      // 초기 중앙 정렬 (xPercent: -50, yPercent: -50)
      gsap.set(headlineEl, { xPercent: -50, yPercent: -50, scale: 1 });
      gsap.set(tokens, { yPercent: 115, opacity: 0 });
      gsap.set(sliderRef.current, { opacity: 0 });

      const heroWidth = heroEl.clientWidth;
      const topMargin = heroWidth >= 1024 ? 42 : 24;
      const targetScale = heroWidth >= 768 ? 48 / 120 : 0.55;

      const introTl = gsap.timeline();

      // 1단계: 왼쪽부터 오른쪽 순서대로 천천히 페이드업
      introTl
        .to(tokens, {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.28,
          ease: 'power3.out',
        })
        // 2단계: 전체 등장 후 작아지면서(48px) 화면 상단 중앙으로 이동 + 배경 이미지 등장
        .to(
          headlineEl,
          {
            top: topMargin,
            left: '50%',
            xPercent: -50,
            yPercent: 0,
            scale: targetScale,
            duration: 0.95,
            ease: 'power3.inOut',
          },
          '+=0.4'
        )
        .to(
          sliderRef.current,
          {
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
          },
          '<'
        );

      // 3단계: kv1 ~ kv7 페이드·슬라이드 없이 바로바로 컷 전환 (무한 반복)
      introTl.call(() => {
        intervalId = window.setInterval(() => {
          setActiveSlide((prev) => (prev + 1) % kvSlides.length);
        }, 1200);
      });

      // 스크롤 시 KV는 고정되고 두 번째 섹션이 위로 덮이며 올라오는 효과
      ScrollTrigger.create({
        trigger: heroEl,
        start: 'top top',
        end: 'bottom top',
        pin: true,
        pinSpacing: false,
      });
    }, heroRef);

    return () => {
      if (intervalId) window.clearInterval(intervalId);
      ctx.revert();
    };
  }, [kvSlides.length]);

  return (
    <section
      ref={heroRef}
      className="hero-kv"
      aria-labelledby="hero-kv-heading"
    >
      {/* 1920×950 풀스크린 즉시 전환 배경 */}
      <div ref={sliderRef} className="hero-kv__slider" aria-hidden="true">
        <div className="hero-kv__track">
          {kvSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className={`hero-kv__slide${
                idx === activeSlide ? ' hero-kv__slide--active' : ''
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className="hero-kv__slide-img"
              />
            </div>
          ))}
        </div>
        <div className="hero-kv__scrim" />
      </div>

      {/* 중앙 120px → 좌측 상단 48px 타이포그래피 */}
      <h1
        id="hero-kv-heading"
        ref={headlineRef}
        className="hero-kv__headline"
      >
        <span className="hero-kv__token-mask">
          <span className="hero-kv__word hero-reveal">DESIGN</span>
        </span>
        <span className="hero-kv__token-mask">
          <span className="hero-kv__cross hero-reveal" aria-hidden="true">
            ×
          </span>
        </span>
        <span className="hero-kv__token-mask">
          <span className="hero-kv__word hero-reveal">CODE</span>
        </span>
        <span className="hero-kv__token-mask">
          <span className="hero-kv__cross hero-reveal" aria-hidden="true">
            ×
          </span>
        </span>
        <span className="hero-kv__token-mask">
          <span className="hero-kv__word hero-reveal">CURIOSITY</span>
        </span>
      </h1>
    </section>
  );
}

export default HeroKV;
