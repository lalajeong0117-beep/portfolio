import { portfolioData } from '@/data/portfolioData';
import './HeroKV.css';

function HeroKV({ isDark, onToggleTheme }) {
  const { owner } = portfolioData;

  return (
    <section className="hero-kv" aria-labelledby="hero-kv-heading">
      <div className="grid-container hero-kv__grid">
        {/* 좌측 메인 타이포그래피 블록 */}
        <div className="hero-kv__typo-col">
          <p className="hero-kv__micro-label">{owner.microLabel}</p>

          <h1 id="hero-kv-heading" className="hero-kv__wordmark">
            <span className="sr-only">Portfolio — {owner.role}</span>

            <span className="hero-kv__char hero-kv__char--p" aria-hidden="true">
              P
            </span>

            <button
              type="button"
              className="hero-kv__toggle"
              aria-pressed={isDark}
              aria-label={
                isDark
                  ? '어두운 테마 켜짐, 클릭하여 밝은 테마로 전환'
                  : '밝은 테마 켜짐, 클릭하여 어두운 테마로 전환'
              }
              title={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
              onClick={onToggleTheme}
            >
              <span className="hero-kv__toggle-dot" aria-hidden="true" />
            </button>

            <span className="hero-kv__char hero-kv__char--rt" aria-hidden="true">
              rt
            </span>

            <span className="hero-kv__char hero-kv__char--f" aria-hidden="true">
              f
            </span>

            <span className="hero-kv__char hero-kv__char--lio" aria-hidden="true">
              lio
            </span>
          </h1>

          <p className="hero-kv__sub-label">{owner.role}</p>
        </div>
      </div>
    </section>
  );
}

export default HeroKV;
