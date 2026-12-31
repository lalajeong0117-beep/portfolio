import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { portfolioData } from '@/data/portfolioData';
import './WithAiSection.css';

gsap.registerPlugin(ScrollTrigger, MorphSVGPlugin);

/* 4가지 AI 툴 아이콘 SVG Path (viewBox: 0 0 24 24) */
const MORPH_SHAPES = {
  chatgpt:
    'M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z',
  antigravity:
    'M12 3c-.98 0-1.83.59-2.29 1.55L3.39 18.04c-.51 1.08-.2 2.29.76 2.79.86.46 1.85.21 2.66-.59 1.48-1.44 3.13-2.36 5.19-2.36 2.05 0 3.7.92 5.19 2.36.81.8 1.8 1.05 2.66.59.96-.5 1.27-1.71.76-2.79L14.29 4.55C13.83 3.59 12.98 3 12 3zm0 5.46l2.74 5.79c-.85-.29-1.76-.44-2.74-.44-.98 0-1.89.15-2.74.44L12 8.46z',
  vscode:
    'M17.46 2.31c-.4-.2-.89-.12-1.22.2L8.1 9.94 4.56 7.24c-.38-.29-.93-.26-1.28.08l-1.13 1.04c-.41.38-.41 1.03 0 1.42L5.26 12l-3.11 2.23c-.41.38-.41 1.03 0 1.42l1.13 1.04c.35.34.9.37 1.28.08l3.54-2.7 8.14 7.43c.33.32.82.39 1.22.2l2.94-1.42c.49-.23.79-.72.79-1.27V4.99c0-.54-.3-1.03-.79-1.27l-2.94-1.41zM16.5 7.76v8.48L10.9 12l5.6-4.24z',
  gemini:
    'M12 1.7c.39 4.95 5.36 9.92 10.3 10.3-4.95.39-9.92 5.36-10.3 10.3-.39-4.95-5.36-9.92-10.3-10.3 4.95-.39 9.92-5.36 10.3-10.3z',
};

function WithAiSection() {
  const sectionRef = useRef(null);
  const morphTargetRef = useRef(null);
  const { withAiSection } = portfolioData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const root = sectionRef.current;

      gsap.from(root.querySelectorAll('.with-ai-reveal'), {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: root,
          start: 'top 78%',
          once: true,
        },
      });

      const morphEl = morphTargetRef.current;
      if (morphEl) {
        const MORPH_DURATION = 0.95;
        const HOLD_DURATION = 0.7; // 각 로고 변형 후 잠시 체류하는 시간 (초)

        // 1. 첫 번째 로고의 원본 d 속성과 fill 컬러 백업
        const firstShapeEl = root.querySelector('#with-ai-shape-chatgpt');
        const initialLogoBackup = {
          d: firstShapeEl?.getAttribute('d') || MORPH_SHAPES.chatgpt,
          fill: '#10A37F',
        };

        gsap.set(morphEl, {
          attr: { d: initialLogoBackup.d },
          fill: initialLogoBackup.fill,
        });

        // 2. 닫힌 루프 구성: [로고 1 -> 로고 2 -> 로고 3 -> 로고 4 -> 백업해 둔 로고 1 원본]
        const closedLoopSteps = [
          { shape: '#with-ai-shape-antigravity', fill: 'url(#with-ai-grad-antigravity)' },
          { shape: '#with-ai-shape-vscode', fill: '#007ACC' },
          { shape: '#with-ai-shape-gemini', fill: 'url(#with-ai-grad-gemini)' },
          { shape: initialLogoBackup.d, fill: initialLogoBackup.fill },
        ];

        const morphTl = gsap.timeline({
          repeat: -1,
          paused: true,
          defaults: {
            duration: MORPH_DURATION,
            ease: 'sine.inOut',
          },
        });

        // 각 구간 앞쪽에만 1회씩 HOLD_DURATION을 두어 루프 경계 이중 대기 없이 모든 로고가 동일하게 체류
        closedLoopSteps.forEach((step) => {
          morphTl.to(
            morphEl,
            {
              morphSVG: {
                shape: step.shape,
                shapeIndex: 0,
              },
              fill: step.fill,
            },
            `+=${HOLD_DURATION}`
          );
        });

        ScrollTrigger.create({
          trigger: root,
          start: 'top 78%',
          once: true,
          onEnter: () => morphTl.play(),
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id={withAiSection.id}
      ref={sectionRef}
      className="with-ai-section"
      aria-labelledby="with-ai-heading"
    >
      <div className="grid-container">
        <h2 id="with-ai-heading" className="with-ai-section__title with-ai-reveal">
          {withAiSection.title}
        </h2>

        <div className="with-ai-section__cards">
          {withAiSection.cards.map((card) => (
            <article
              key={card.id}
              className="with-ai-card with-ai-reveal"
              tabIndex={0}
            >
              <div
                className={`with-ai-card__media ${
                  card.type === 'morph'
                    ? 'with-ai-card__media--morph'
                    : 'with-ai-card__media--image'
                }`}
              >
                {card.type === 'morph' ? (
                  <svg
                    className="with-ai-card__morph-svg"
                    viewBox="0 0 24 24"
                    role="img"
                    aria-label="ChatGPT, Google Antigravity, VS Code, Gemini 모핑 아이콘"
                  >
                    <defs>
                      <linearGradient
                        id="with-ai-grad-antigravity"
                        x1="0%"
                        y1="100%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#3186FF" />
                        <stop offset="45%" stopColor="#EA4335" />
                        <stop offset="72%" stopColor="#FBBC04" />
                        <stop offset="100%" stopColor="#34A853" />
                      </linearGradient>
                      <linearGradient
                        id="with-ai-grad-gemini"
                        x1="0%"
                        y1="100%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#4285F4" />
                        <stop offset="100%" stopColor="#A67AF4" />
                      </linearGradient>
                      <path
                        id="with-ai-shape-chatgpt"
                        d={MORPH_SHAPES.chatgpt}
                      />
                      <path
                        id="with-ai-shape-antigravity"
                        d={MORPH_SHAPES.antigravity}
                      />
                      <path
                        id="with-ai-shape-vscode"
                        d={MORPH_SHAPES.vscode}
                      />
                      <path
                        id="with-ai-shape-gemini"
                        d={MORPH_SHAPES.gemini}
                      />
                    </defs>
                    <path
                      ref={morphTargetRef}
                      d={MORPH_SHAPES.chatgpt}
                      fill="#10A37F"
                      fillRule="nonzero"
                    />
                  </svg>
                ) : (
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="with-ai-card__img"
                    loading="lazy"
                  />
                )}
              </div>

              <div className="with-ai-card__meta">
                <h3 className="with-ai-card__title">{card.title}</h3>
                <p className="with-ai-card__desc">{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WithAiSection;
