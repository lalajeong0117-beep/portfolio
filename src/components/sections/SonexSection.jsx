import ProjectIntroSection from '@/components/sections/ProjectIntroSection';
import { portfolioData } from '@/data/portfolioData';

function SonexSection() {
  return (
    <ProjectIntroSection
      data={{
        ...portfolioData.sonexSection,
        logoAlt: 'SONEX 헤드폰 브랜드 로고',
        productAlt: 'SONEX 프리미엄 헤드폰 제품 이미지',
      }}
    />
  );
}

export default SonexSection;
