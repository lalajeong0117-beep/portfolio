import SeoHead from '@/components/common/SeoHead';
import HeroKV from '@/components/sections/HeroKV';
import AboutSection from '@/components/sections/AboutSection';
import { portfolioData } from '@/data/portfolioData';

function Home({ isDark, onToggleTheme }) {
  const { owner } = portfolioData;

  return (
    <>
      <SeoHead
        title="홈"
        description={owner.tagline}
        canonicalPath="/"
      />
      <HeroKV isDark={isDark} onToggleTheme={onToggleTheme} />
      <AboutSection />
    </>
  );
}

export default Home;
