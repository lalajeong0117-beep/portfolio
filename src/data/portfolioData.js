import figmaIcon2 from '@assets/images/icon/figma-icon2.png';
import photoshopIcon2 from '@assets/images/icon/photoshop-icon2.png';
import autocadIcon2 from '@assets/images/icon/auto-cad-icon2.png';
import max3dsIcon2 from '@assets/images/icon/3dsmax-icon2.png';
import illustratorIcon2 from '@assets/images/icon/illustrator-icon2.png';

export const portfolioData = {
  owner: {
    name: 'Portfolio',
    role: 'UX/UI DESIGNER',
    microLabel: 'UNZIP NOW - J .RAR',
    tagline: '사용자 경험과 검색 최적화를 고려한 웹 서비스를 만듭니다.',
    email: 'contact@example.com',
  },
  about: {
    title: 'WHO AM I ?',
    catchphrase: '“상상은 끝없이, 구현은 완벽하게”',
    paragraphs: [
      '공간의 흐름을 읽던 시선으로 디지털 화면의 사용자 경험을 설계합니다.\n디자인부터 콘텐츠, 마케팅 관점의 발견(SEO)까지 서비스의 전체 여정을 연결합니다.',
      '익숙하지 않은 영역에도 먼저 부딪혀 디자인과 구현, SEO까지 직접 연결하며 배움의 폭을 넓혀왔습니다.\n안 해본 건 있어도 못 만드는 건 없게, 끝없는 상상을 현실로 만드는 디자이너입니다.',
    ],
    education: {
      title: 'EDUCATION',
      period: '2022-2025',
      detail: '계원예술대학교 전시 디자인과 졸업',
    },
    experience: {
      title: 'EXPERIENCE',
      period: '2026.08 - 2027.01',
      detail: '[기업실무프로젝트]SEO 최적화 디지털 브랜딩 UI/UX 웹서비스 구현 수료',
    },
    licence: {
      title: 'LISENCE',
      items: ['GTQ 1급', 'DIAT 디지털정보활용능력 4종'],
    },
    skills: {
      title: 'SKILLS',
      items: [
        { id: 'figma', label: 'Figma', icon: figmaIcon2 },
        { id: 'photoshop', label: 'Photoshop', icon: photoshopIcon2 },
        { id: 'autocad', label: 'AUTO CAD', icon: autocadIcon2 },
        { id: '3dsmax', label: '3ds MAX', icon: max3dsIcon2 },
        { id: 'illustrator', label: 'Illustrator', icon: illustratorIcon2 },
      ],
    },
  },
  projects: [],
};
