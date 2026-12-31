import { Link } from 'react-router-dom';
import SeoHead from '@/components/common/SeoHead';
import ProjectIntroSection from '@/components/sections/ProjectIntroSection';
import ProjectDesignSection from '@/components/sections/ProjectDesignSection';
import OvelUserFlowSection from '@/components/sections/OvelUserFlowSection';
import OvelConceptSection from '@/components/sections/OvelConceptSection';
import OvelClosingSection from '@/components/sections/OvelClosingSection';
import { portfolioData } from '@/data/portfolioData';

function OvelDetailPage() {
  const { ovelSection, ovelDesignSection } = portfolioData;

  return (
    <>
      <SeoHead
        title="OVEL — TEAM PROJECT"
        description={ovelSection.overviewText}
        canonicalPath="/projects/ovel"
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
      <ProjectIntroSection data={ovelSection} />
      <ProjectDesignSection data={ovelDesignSection} />
      <div style={{ backgroundColor: '#777777' }}>
        <OvelUserFlowSection />
        <OvelConceptSection />
        <OvelClosingSection />
      </div>
    </>
  );
}

export default OvelDetailPage;
