import SeoHead from '@/components/common/SeoHead';
import HeroKV from '@/components/sections/HeroKV';
import AboutSection from '@/components/sections/AboutSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import WithAiSection from '@/components/sections/WithAiSection';
import StatementBannerSection from '@/components/sections/StatementBannerSection';
import ContactSection from '@/components/sections/ContactSection';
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
      <ProjectsSection />
      <WithAiSection />
      <StatementBannerSection />
      <ContactSection />
    </>
  );
}

export default Home;
