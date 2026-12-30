import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './StatementBannerSection.css';

gsap.registerPlugin(ScrollTrigger);

const PRIMARY_PHRASES = ['THINK IT.', 'DESIGN IT.', 'BUILD IT.'];
const ALT_PHRASES = ['MAKE IT BOLD.', 'MAKE IT WORK.'];

function StatementBannerSection() {
  const sectionRef = useRef(null);
  const phraseRefs = useRef([]);
  const toggleRef = useRef(null);
  const [isPrimary, setIsPrimary] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const phrases = phraseRefs.current.filter(Boolean);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=900',
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });

      // 핀 고정 상태에서 왼쪽 문구부터 오른쪽 마지막 문구까지 차례대로 페이드업 후 핀 해제
      tl.fromTo(
        phrases,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.7,
          ease: 'power3.out',
        }
      ).fromTo(
        toggleRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
        '-=0.3'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 탭 버튼 전환 시 문구 부드러운 교체 연출
  useEffect(() => {
    const phrases = phraseRefs.current.filter(Boolean);
    if (!phrases.length) return;

    gsap.fromTo(
      phrases,
      { yPercent: 45, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power3.out',
      }
    );
  }, [isPrimary]);

  const activePhrases = isPrimary ? PRIMARY_PHRASES : ALT_PHRASES;

  return (
    <div className="statement-banner-wrapper">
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
                  ? '슬로건 모드 전환 (현재: THINK IT. DESIGN IT. BUILD IT.)'
                  : '슬로건 모드 전환 (현재: MAKE IT BOLD. MAKE IT WORK.)'
              }
              onClick={() => setIsPrimary((prev) => !prev)}
            >
              <span className="statement-banner__toggle-label">ON</span>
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
