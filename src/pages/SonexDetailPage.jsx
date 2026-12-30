import { Link } from 'react-router-dom';
import SeoHead from '@/components/common/SeoHead';
import SonexSection from '@/components/sections/SonexSection';
import SonexDesignSection from '@/components/sections/SonexDesignSection';
import SonexDevicesSection from '@/components/sections/SonexDevicesSection';
import SonexOutputSection from '@/components/sections/SonexOutputSection';
import SonexClosingSection from '@/components/sections/SonexClosingSection';
import { portfolioData } from '@/data/portfolioData';

function SonexDetailPage() {
  const { sonexSection, sonexSubPageBg } = portfolioData;

  return (
    <>
      <SeoHead
        title="SONEX — PERSONAL PROJECT"
        description={sonexSection.overviewText}
        canonicalPath="/projects/sonex"
      />
      <Link
        to="/#projects"
        style={{
          position: 'fixed',
          top: '24px',
          left: '24px',
          zIndex: 50,
          padding: '8px 16px',
          borderRadius: '9999px',
          backgroundColor: 'rgba(255, 255, 255, 0.88)',
          border: '1px solid #cdcdcd',
          color: '#262626',
          fontFamily: 'var(--font-roboto)',
          fontSize: '14px',
          fontWeight: 500,
          backdropFilter: 'blur(8px)',
        }}
      >
        ← BACK
      </Link>
      <SonexSection />
      <div
        style={{
          width: '100%',
          backgroundImage: `url(${sonexSubPageBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <SonexDesignSection />
        <SonexDevicesSection />
        <SonexOutputSection />
        <SonexClosingSection />
      </div>
    </>
  );
}

export default SonexDetailPage;
