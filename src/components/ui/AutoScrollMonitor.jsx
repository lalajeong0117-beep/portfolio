import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

function AutoScrollMonitor({
  siteUrl = 'https://sonex-headphone.vercel.app/',
  imageSrc,
  alt = 'SONEX 웹사이트 미리보기',
  duration = 18,
  frameless = false,
}) {
  const monitorRef = useRef(null);
  const viewportRef = useRef(null);
  const imgRef = useRef(null);
  const tweenRef = useRef(null);

  const [mode, setMode] = useState(imageSrc ? 'auto' : 'live');
  const [isInView, setIsInView] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [scrollDist, setScrollDist] = useState(0);
  const [iframeScale, setIframeScale] = useState(1);
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!imageSrc) {
      setMode('live');
    }
  }, [imageSrc]);

  const measure = useCallback(() => {
    const viewportEl = viewportRef.current;
    if (!viewportEl) return;

    const vpWidth = viewportEl.offsetWidth;
    const vpHeight = viewportEl.offsetHeight;
    setViewportSize({ width: vpWidth, height: vpHeight });

    if (vpWidth > 0) {
      setIframeScale(vpWidth / 1440);
    }

    const imgEl = imgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalHeight > 0) {
      const dist = Math.max(0, imgEl.offsetHeight - vpHeight);
      setScrollDist(dist);

      if (import.meta.env.DEV && dist <= 0) {
        console.warn(
          `[AutoScrollMonitor] scrollDist가 ${dist}px입니다. 세로로 긴 풀페이지 스크린샷 대신 짧은 이미지가 전달되었는지 확인하세요.`,
          { imgHeight: imgEl.offsetHeight, viewportHeight: vpHeight, imageSrc }
        );
      }
    }
  }, [imageSrc]);

  // ResizeObserver 및 이미 로드된 이미지 즉시 측정
  useEffect(() => {
    const viewportEl = viewportRef.current;
    if (!viewportEl) return undefined;

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(viewportEl);
    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [mode, measure]);

  // IntersectionObserver로 섹션 진입 감지
  useEffect(() => {
    const targetEl = monitorRef.current;
    if (!targetEl) return undefined;

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    intersectionObserver.observe(targetEl);
    return () => intersectionObserver.disconnect();
  }, []);

  // GSAP 기반 부드러운 무한 왕복 자동 스크롤 (위 -> 아래 -> 위)
  useEffect(() => {
    if (tweenRef.current) {
      tweenRef.current.kill();
      tweenRef.current = null;
    }

    if (mode !== 'auto' || !imageSrc || scrollDist <= 0 || !imgRef.current) {
      return undefined;
    }

    const tween = gsap.fromTo(
      imgRef.current,
      { y: 0 },
      {
        y: -scrollDist,
        duration,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        repeatDelay: 0.6,
        paused: !(isInView && !isPaused),
      }
    );

    tweenRef.current = tween;

    return () => {
      tween.kill();
      tweenRef.current = null;
    };
  }, [mode, imageSrc, scrollDist, duration]);

  // 화면 진입 / 호버 상태에 따라 재생·일시정지 제어
  useEffect(() => {
    if (!tweenRef.current) return;
    if (isInView && !isPaused) {
      tweenRef.current.play();
    } else {
      tweenRef.current.pause();
    }
  }, [isInView, isPaused]);

  const handleToggleMode = () => {
    if (!imageSrc) return;
    setMode((prev) => (prev === 'auto' ? 'live' : 'auto'));
  };

  const viewportContent = (
    <div
      ref={viewportRef}
      className={`auto-scroll-monitor__viewport${
        frameless ? ' auto-scroll-monitor__viewport--frameless' : ''
      }`}
    >
      {mode === 'auto' && imageSrc ? (
        <img
          ref={imgRef}
          src={imageSrc}
          alt={alt}
          onLoad={measure}
          className="auto-scroll-monitor__img"
        />
      ) : (
        <iframe
          src={siteUrl}
          title={alt}
          className="auto-scroll-monitor__iframe"
          style={{
            width: '1440px',
            height:
              iframeScale > 0 && viewportSize.height > 0
                ? `${Math.ceil(viewportSize.height / iframeScale)}px`
                : '810px',
            transform: `scale(${iframeScale})`,
            transformOrigin: 'top left',
          }}
          loading="lazy"
        />
      )}

      {/* 우측 하단 호버 컨트롤 바 */}
      <div className="auto-scroll-monitor__controls">
        {imageSrc && (
          <button
            type="button"
            className="auto-scroll-monitor__btn"
            onClick={handleToggleMode}
          >
            {mode === 'auto' ? '실제 사이트로 조작하기' : '자동 미리보기'}
          </button>
        )}
        <a
          href={siteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="auto-scroll-monitor__btn"
        >
          실제 사이트 보기 ↗
        </a>
      </div>
    </div>
  );

  if (frameless) {
    return (
      <div
        ref={monitorRef}
        className="auto-scroll-monitor auto-scroll-monitor--frameless"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {viewportContent}
      </div>
    );
  }

  return (
    <div
      ref={monitorRef}
      className="auto-scroll-monitor"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* 상단 블랙 이너 베젤 */}
      <div className="auto-scroll-monitor__bezel">{viewportContent}</div>

      {/* 하단 실버 알루미늄 턱 & 스탠드 */}
      <div className="auto-scroll-monitor__chin" aria-hidden="true" />
      <div className="auto-scroll-monitor__neck" aria-hidden="true" />
      <div className="auto-scroll-monitor__base" aria-hidden="true" />
    </div>
  );
}

export default AutoScrollMonitor;
