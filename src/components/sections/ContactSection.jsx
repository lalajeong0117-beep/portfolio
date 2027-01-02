import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import githubIcon from '@assets/images/icon/github-icon.svg';
import instaIcon from '@assets/images/icon/insta-icon.svg';
import emailIcon from '@assets/images/icon/email-icon.svg';
import resumeIcon from '@assets/images/icon/resume-icon.svg';
import blogIcon from '@assets/images/icon/blog-icon.svg';
import { portfolioData } from '@/data/portfolioData';
import './ContactSection.css';

const CONTACT_LETTERS = ['C', 'O', 'N', 'T', 'A', 'C', 'T'];

const CONTACT_COPIES = [
  {
    ko: '좋은 팀을 만나 더 크게 배우고 더 빠르게 달리고 싶습니다.',
    en: 'Ready to join a great team, think bigger, and move faster.',
  },
  {
    ko: '안 될 이유보다 될 방법을 먼저 찾겠습니다.',
    en: "I look for how it works before why it won't",
  },
  {
    ko: '될 때까지 파고들어 완성하겠습니다.',
    en: 'I dig in and refine until it works.',
  },
  {
    ko: '실행 속도와 끝까지 파고드는 끈기로 채워 나가겠습니다.',
    en: "I'll fill every step with fast execution and relentless grit.",
  },
  {
    ko: '처음 맡은 일일수록 기준을 끝까지 끌어올려 완성해 내겠습니다.',
    en: 'I raise the bar on every first project until it lands right.',
  },
  {
    ko: '막히는 일은 될 때까지 고쳐 놓고 퇴근하겠습니다.',
    en: "I keep fixing what's stuck until it works, then I clock out.",
  },
  {
    ko: '한 번 맡은 일은 누구 손도 안 거치게 끝내겠습니다.',
    en: 'Once I take a task I finish it without needing a rescue.',
  },
];

const DEPTH_LAYERS = Array.from({ length: 14 }, (_, index) => index);

const CONTACT_LINKS = [
  {
    id: 'github',
    label: 'GitHub (@lalajeong0117-beep)',
    href: 'https://github.com/lalajeong0117-beep',
    icon: githubIcon,
  },
  {
    id: 'instagram',
    label: 'Instagram (@kimdururumii)',
    href: 'https://www.instagram.com/kimdururumii/',
    icon: instaIcon,
  },
  {
    id: 'email',
    label: `Gmail로 이메일 보내기 (${portfolioData.owner.email})`,
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      portfolioData.owner.email
    )}`,
    icon: emailIcon,
  },
  {
    id: 'resume',
    label: '이력서 PDF 보기',
    href: '/20270102_Resume.PDF',
    icon: resumeIcon,
  },
  {
    id: 'blog',
    label: '네이버 블로그 (reallalaland)',
    href: 'https://blog.naver.com/reallalaland',
    icon: blogIcon,
  },
];

const CONTACT_FOOTER_COPY =
  'I look closely at the people, problems, and details behind every project. Working across design and code, I turn ideas into clear digital experiences. Curiosity drives my questions; precision shapes every decision. Through collaboration and experimentation, I build meaningful work today—ready to grow and move faster with a great team tomorrow.';

function ContactSection() {
  const cubeRef = useRef(null);
  const layerRefs = useRef([]);
  const koRef = useRef(null);
  const enRef = useRef(null);

  useEffect(() => {
    const cube = cubeRef.current;
    const koEl = koRef.current;
    const enEl = enRef.current;
    const layers = layerRefs.current.filter(Boolean);

    if (!cube || !koEl || !enEl || layers.length === 0) return;

    let currentIndex = 0;
    let activeTimeline = null;
    let activeDelay = null;
    let isDisposed = false;

    const applyStepContent = (stepIndex) => {
      const letter = CONTACT_LETTERS[stepIndex];
      const copy = CONTACT_COPIES[stepIndex];

      layers.forEach((layer) => {
        layer.textContent = letter;
      });
      koEl.textContent = copy.ko;
      enEl.textContent = copy.en;
    };

    applyStepContent(0);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const scheduleReducedStep = () => {
        if (isDisposed) return;
        activeDelay = gsap.delayedCall(2.5, () => {
          if (isDisposed) return;
          currentIndex = (currentIndex + 1) % CONTACT_LETTERS.length;
          applyStepContent(currentIndex);
          scheduleReducedStep();
        });
      };

      scheduleReducedStep();

      return () => {
        isDisposed = true;
        activeDelay?.kill();
      };
    }

    gsap.set(cube, {
      rotationY: 0,
      transformOrigin: '50% 50% -7px',
    });
    gsap.set([koEl, enEl], {
      y: 0,
      opacity: 1,
    });

    const playNextTransition = () => {
      if (isDisposed) return;

      const nextIndex = (currentIndex + 1) % CONTACT_LETTERS.length;

      activeTimeline = gsap.timeline({
        onComplete: () => {
          if (isDisposed) return;
          currentIndex = nextIndex;
          activeDelay = gsap.delayedCall(2.2, playNextTransition);
        },
      });

      activeTimeline
        .to(
          cube,
          {
            rotationY: -90,
            duration: 0.6,
            ease: 'power2.in',
          },
          0
        )
        .to(
          [koEl, enEl],
          {
            y: -14,
            opacity: 0,
            duration: 0.45,
            ease: 'power2.in',
          },
          0
        )
        .call(() => {
          applyStepContent(nextIndex);
          gsap.set(cube, {
            rotationY: 90,
            transformOrigin: '50% 50% -7px',
          });
          gsap.set([koEl, enEl], {
            y: 20,
            opacity: 0,
          });
        })
        .to(cube, {
          rotationY: 0,
          duration: 0.75,
          ease: 'power3.out',
        })
        .to(
          [koEl, enEl],
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
          },
          '<'
        );
    };

    activeDelay = gsap.delayedCall(2.2, playNextTransition);

    return () => {
      isDisposed = true;
      activeDelay?.kill();
      activeTimeline?.kill();
    };
  }, []);

  return (
    <section id="contact" className="contact-section" aria-label="Contact">
      <div className="contact-section__inner">
        <p ref={koRef} className="contact-section__ko">
          {CONTACT_COPIES[0].ko}
        </p>

        <div className="contact-section__center" aria-hidden="true">
          <div ref={cubeRef} className="contact-section__center-cube">
            {DEPTH_LAYERS.map((layerIndex) => (
              <span
                key={layerIndex}
                ref={(el) => {
                  layerRefs.current[layerIndex] = el;
                }}
                className={
                  layerIndex === 0
                    ? 'contact-section__center-layer'
                    : 'contact-section__center-layer contact-section__center-layer--depth'
                }
                style={{ transform: `translateZ(-${layerIndex}px)` }}
              >
                {CONTACT_LETTERS[0]}
              </span>
            ))}
          </div>
        </div>

        <p ref={enRef} className="contact-section__en">
          {CONTACT_COPIES[0].en}
        </p>
      </div>

      <div className="contact-section__bottom">
        <div className="contact-section__icons">
          {CONTACT_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-section__icon-link"
              aria-label={item.label}
              title={item.label}
            >
              <img
                src={item.icon}
                alt=""
                aria-hidden="true"
                className="contact-section__icon-img"
              />
            </a>
          ))}
        </div>

        <p className="contact-section__bio">{CONTACT_FOOTER_COPY}</p>
      </div>
    </section>
  );
}

export default ContactSection;
