import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './StatementBannerSection.css';

gsap.registerPlugin(ScrollTrigger);

const PRIMARY_PHRASES = ['THINK IT.', 'DESIGN IT.', 'BUILD IT.'];
const ALT_PHRASES = ['MAKE IT BOLD.', 'MAKE IT WORK.'];

function StatementBannerSection() {
  const wrapperRef = useRef(null);
  const sectionRef = useRef(null);
  const phraseRefs = useRef([]);
  const toggleRef = useRef(null);
  // 최초 진입 시 OFF 상태가 활성화
  const [isPrimary, setIsPrimary] = useState(false);
  const hasInteractedRef = useRef(false);

  // 최초 진입 시 자동 페이드업 (마우스 휠 없이)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const phrases = phraseRefs.current.filter(Boolean);
      const lastIdx = phrases.length - 1;
      const earlierPhrases = phrases.slice(0, lastIdx);
      const lastPhrase = phrases[lastIdx];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
          once: true,
        },
      });

      if (earlierPhrases.length) {
        tl.fromTo(
          earlierPhrases,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.35,
            ease: 'power3.out',
          }
        );
      }

      if (lastPhrase) {
        tl.fromTo(
          lastPhrase,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
          },
          earlierPhrases.length ? '-=0.25' : 0
        );
      }

      if (toggleRef.current) {
        tl.fromTo(
          toggleRef.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
          },
          '<'
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // ON/OFF 버튼 클릭 시 문구 왼쪽→오른쪽 순차 페이드업, ON 완료 후 아래 Contact/Footer로 자동 스크롤
  useEffect(() => {
    if (!hasInteractedRef.current) return;

    const phrases = phraseRefs.current.filter(Boolean);
    if (!phrases.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        phrases,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.32,
          ease: 'power3.out',
          onComplete: () => {
            if (!isPrimary) return;
            const contactTarget =
              document.querySelector('#contact') ||
              document.querySelector('footer');
            if (contactTarget) {
              const targetY =
                contactTarget.getBoundingClientRect().top + window.scrollY;
              const scrollProxy = { y: window.scrollY };
              gsap.to(scrollProxy, {
                y: targetY,
                duration: 1.0,
                ease: 'power3.inOut',
                onUpdate: () => window.scrollTo(0, scrollProxy.y),
              });
            }
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isPrimary]);

  const activePhrases = isPrimary ? PRIMARY_PHRASES : ALT_PHRASES;

  const handleToggle = () => {
    hasInteractedRef.current = true;
    setIsPrimary((prev) => !prev);
  };

  return (
    <div ref={wrapperRef} className="statement-banner-wrapper">
      <section
        ref={sectionRef}
        className={`statement-banner${isPrimary ? '' : ' statement-banner--alt'}`}
        aria-label="슬로건 배너"
      >
        <div className="statement-banner__inner">
          <div className="statement-banner__content">
            <button
              ref={toggleRef}
              type="button"
              className="statement-banner__toggle"
              aria-pressed={isPrimary}
              aria-label={
                isPrimary
                  ? '슬로건 모드 전환 (현재: ON)'
                  : '슬로건 모드 전환 (현재: OFF)'
              }
              onClick={handleToggle}
            >
              <span className="statement-banner__toggle-label">
                {isPrimary ? 'ON' : 'OFF'}
              </span>
              <span
                className="statement-banner__toggle-circle"
                aria-hidden="true"
              />
            </button>

            <p className="statement-banner__headline">
              {activePhrases.map((phrase, idx) => (
                <span key={phrase} className="statement-banner__phrase-mask">
                  <span
                    ref={(el) => {
                      phraseRefs.current[idx] = el;
                    }}
                    className="statement-banner__phrase"
                  >
                    {phrase}
                  </span>
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default StatementBannerSection;
