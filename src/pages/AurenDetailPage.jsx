import { Link } from 'react-router-dom';
import SeoHead from '@/components/common/SeoHead';
import AurenSection from '@/components/sections/AurenSection';
import AurenDesignSection from '@/components/sections/AurenDesignSection';
import SonexDevicesSection from '@/components/sections/SonexDevicesSection';
import SonexOutputSection from '@/components/sections/SonexOutputSection';
import SonexClosingSection from '@/components/sections/SonexClosingSection';
import { portfolioData } from '@/data/portfolioData';

function AurenDetailPage() {
  const {
    aurenSection,
    aurenDevicesSection,
    aurenOutputSection,
    aurenClosingSection,
  } = portfolioData;

  return (
    <>
      <SeoHead
        title="AUREN — PERSONAL PROJECT"
        description={aurenSection.overviewText}
        canonicalPath="/projects/auren"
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
          border: '1px solid #cea873',
          color: '#262626',
          fontFamily: 'var(--font-roboto)',
          fontSize: '14px',
          fontWeight: 500,
          backdropFilter: 'blur(8px)',
        }}
      >
        ← BACK
      </Link>
      <AurenSection />
      <div style={{ width: '100%', backgroundColor: '#E9E0D5' }}>
        <AurenDesignSection />
        <SonexDevicesSection data={aurenDevicesSection} />
        <SonexOutputSection data={aurenOutputSection} />
        <SonexClosingSection data={aurenClosingSection} />
      </div>
    </>
  );
}

export default AurenDetailPage;
