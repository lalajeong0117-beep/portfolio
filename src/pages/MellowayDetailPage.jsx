import { Link } from 'react-router-dom';
import SeoHead from '@/components/common/SeoHead';
import ProjectIntroSection from '@/components/sections/ProjectIntroSection';
import ProjectDesignSection from '@/components/sections/ProjectDesignSection';
import SonexDevicesSection from '@/components/sections/SonexDevicesSection';
import SonexOutputSection from '@/components/sections/SonexOutputSection';
import SonexClosingSection from '@/components/sections/SonexClosingSection';
import { portfolioData } from '@/data/portfolioData';

function MellowayDetailPage() {
  const {
    mellowaySection,
    mellowayDesignSection,
    mellowayDevicesSection,
    mellowayOutputSection,
    mellowayClosingSection,
  } = portfolioData;

  return (
    <>
      <SeoHead
        title="MELLOWAY — TEAM PROJECT"
        description={mellowaySection.overviewText}
        canonicalPath="/projects/melloway"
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
      <ProjectIntroSection data={mellowaySection} />
      <ProjectDesignSection data={mellowayDesignSection} />
      <div style={{ width: '100%', backgroundColor: '#EDF7FF' }}>
        <SonexDevicesSection data={mellowayDevicesSection} />
        <SonexOutputSection data={mellowayOutputSection} />
        <SonexClosingSection data={mellowayClosingSection} />
      </div>
    </>
  );
}

export default MellowayDetailPage;
