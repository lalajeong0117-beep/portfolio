import SeoHead from '@/components/common/SeoHead';
import HeroKV from '@/components/sections/HeroKV';
import AboutSection from '@/components/sections/AboutSection';
import IndexSection from '@/components/sections/IndexSection';
import SonexSection from '@/components/sections/SonexSection';
import SonexDesignSection from '@/components/sections/SonexDesignSection';
import SonexMockupSection from '@/components/sections/SonexMockupSection';
import AurenSection from '@/components/sections/AurenSection';
import AurenDesignSection from '@/components/sections/AurenDesignSection';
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
      <IndexSection />
      <SonexSection />
      <SonexDesignSection />
      <SonexMockupSection />
      <AurenSection />
      <AurenDesignSection />
    </>
  );
}

export default Home;
