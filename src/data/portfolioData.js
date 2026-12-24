import figmaIcon from '@assets/images/icon/figma-icon.png';
import antigravityIcon from '@assets/images/icon/antigravity-icon.png';
import chatGptIcon from '@assets/images/icon/chat-gpt-icon.png';
import figmaIcon2 from '@assets/images/icon/figma-icon2.png';
import photoshopIcon2 from '@assets/images/icon/photoshop-icon2.png';
import autocadIcon2 from '@assets/images/icon/auto-cad-icon2.png';
import max3dsIcon2 from '@assets/images/icon/3dsmax-icon2.png';
import illustratorIcon2 from '@assets/images/icon/illustrator-icon2.png';
import sonexLogo from '@assets/images/SONEX-logo.png';
import sonexBg from '@assets/images/sonex-1.jpg';
import sonexDesignBg from '@assets/images/sonex-1-2.jpg';
import sonexHeadphone from '@assets/images/sonex-2.png';
import sonexDesignTypo from '@assets/images/SONEX-design-logo-typo.png';
import sonexHeadphone1 from '@assets/images/sonex-headphone1.png';
import sonexHeadphone2 from '@assets/images/sonex-headphone2.png';
import sonexHeadphone3 from '@assets/images/sonex-headphone3.png';
import sonexArchiveScroll from '@assets/images/sonex_archive-scroll1.jpg';
import sonexEsgScroll from '@assets/images/sonex_esg-scroll2.jpg';
import sonexImacMockup from '@assets/images/sonex_imac-mokup.png';
import aurenBg from '@assets/images/auren-1.jpg';
import aurenDesignBg from '@assets/images/auren-2.jpg';
import aurenLogo from '@assets/images/AUREN-logo.png';
import aurenPen from '@assets/images/AUREN-PEN.png';

export const portfolioData = {
  owner: {
    name: 'Portfolio',
    role: 'UX/UI DESIGNER',
    microLabel: 'UNZIP NOW - J .RAR',
    tagline: '사용자 경험과 검색 최적화를 고려한 웹 서비스를 만듭니다.',
    email: 'lalajeong0117@gmail.com',
  },
  about: {
    title: 'WHO AM I ?',
    contactInfo: [
      { label: 'NAME', value: '정라라', href: null, gap: 40 },
      {
        label: 'CALL',
        value: '010-7655-3813',
        href: 'tel:010-7655-3813',
        gap: 59,
      },
      {
        label: 'Email',
        value: 'lalajeong0117@gmail.com',
        href: 'mailto:lalajeong0117@gmail.com',
        gap: 58,
      },
    ],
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
  indexSection: {
    title: 'INDEX',
    groups: [
      {
        number: '01',
        category: 'PERSONAL PROJECT',
        items: [
          { id: 'sonex', title: 'SONEX : HEADPHONE', href: '#project-sonex' },
          {
            id: 'auren',
            title: 'AUREN : PREMIUM MOUNTAIN PEN',
            href: '#project-auren',
          },
        ],
      },
      {
        number: '02',
        category: 'TEAM PROJECT',
        items: [
          {
            id: 'melloway',
            title: 'MELLOWAY : CAMPING CAR',
            href: '#project-melloway',
          },
          { id: 'ovel', title: 'OVEL: PREMIUM FRY PEN', href: '#project-ovel' },
        ],
      },
    ],
  },
  sonexSection: {
    id: 'project-sonex',
    category: 'PERSONAL PROJECT',
    logo: sonexLogo,
    bgImage: sonexBg,
    productImage: sonexHeadphone,
    overviewTitle: 'OVERVIEW',
    overviewText:
      '가상의 프리미엄 헤드폰 브랜드 SONEX의 공식 웹사이트를 기획·제작했습니다.\n정밀한 음향 기술과 제품의 디테일 및 설계 구조가 한눈에 들어오도록 화면 구성과\nUI 디자인, 웹 구현까지 전 과정을 직접 진행했습니다.',
    links: [
      {
        id: 'figma',
        label: 'Figma',
        href: 'https://www.figma.com/design/5Vx6Exc9uXR3JGdmPkiO9G/%EC%A0%95%EB%9D%BC%EB%9D%BC-%ED%8C%8C%EC%9D%BC-ver-2?node-id=141-75&t=I7o5oTX0OBB4Drbv-1',
      },
      {
        id: 'site',
        label: 'Site',
        href: 'https://sonex-headphone.vercel.app/',
      },
    ],
    processTitle: 'PROCESS',
    processText: '개인작업 100%',
    programTitle: 'PROGRAM',
    programIcons: [
      { id: 'figma', label: 'Figma', icon: figmaIcon },
      { id: 'antigravity', label: 'Antigravity', icon: antigravityIcon },
      { id: 'chatgpt', label: 'ChatGPT', icon: chatGptIcon },
    ],
  },
  sonexDesignSection: {
    id: 'project-sonex-design',
    category: 'PERSONAL PROJECT',
    bgImage: sonexDesignBg,
    designConcept: {
      title: 'DESGIN CONCEPT',
      paragraphs: [
        '미니멀한 화이트 톤과 절제된 레이아웃을 바탕으로 시각적 잡음을 덜어냈습니다.',
        '충분한 여백과 명확한 타이포그래피 위계로 메탈 재질의 질감에 시선이 모이도록 정리하고,',
        '제품의 디테일과 설계 구조를 직관적으로 살펴볼 수 있는 차분하고 프리미엄한 브랜드 경험을 담았습니다.',
      ],
    },
    productDesign: {
      title: 'PRODUCT DESIGN',
      items: [
        { id: 'hp1', alt: 'SONEX 헤드폰 화이트 에디션', image: sonexHeadphone1 },
        { id: 'hp2', alt: 'SONEX 헤드폰 샌드 베이지 에디션', image: sonexHeadphone2 },
        { id: 'hp3', alt: 'SONEX 헤드폰 다크 브라운 에디션', image: sonexHeadphone3 },
      ],
    },
    typography: {
      title: 'TYPOGRAPHY',
      typoImage: sonexDesignTypo,
      paragraphs: [
        '기하학적인 비례와 깔끔한 직선미를 지닌 산세리프 서체 Montserrat을 사용해 브랜드의 현대적이고 정밀한 이미지를 강조했습니다.',
        '넓은 자간과 뚜렷한 굵기 대비를 통해 제목과 본문의 위계를 명확히 나누고, 미니멀한 화면 속에서도 가독성과 세련된 균형감을 유지했습니다.',
      ],
    },
    usedColor: {
      title: 'USED COLOR',
      swatches: [
        { hex: '#2C2C2C', bg: '#2C2C2C', text: '#FFFFFF', border: 'none' },
        {
          hex: '#FAFAFA',
          bg: '#FAFAFA',
          text: '#262626',
          border: '1px solid #CDCDCD',
        },
      ],
      caption:
        '두 가지 무채색만을 사용해 메탈 소재의 질감과 제품 디테일에 온전히 시선이 모이도록 절제했습니다.',
    },
  },
  sonexMockupSection: {
    id: 'project-sonex-mockup',
    bgImage: sonexDesignBg,
    archiveImage: {
      src: sonexArchiveScroll,
      alt: 'SONEX THE ARCHIVE 페이지 스크롤 시안',
    },
    esgImage: {
      src: sonexEsgScroll,
      alt: 'SONEX Sound of Future ESG 페이지 스크롤 시안',
    },
    imacImage: {
      src: sonexImacMockup,
      alt: 'SONEX 웹사이트 아이맥 목업',
    },
    // 실제 사이트(iframe) 기본 표시. 추후 풀페이지 이미지 자동 스크롤을 원할 경우 이미지 import 값으로 교체하세요.
    screenImage: null,
    siteUrl: 'https://sonex-headphone.vercel.app/',
  },
  aurenSection: {
    id: 'project-auren',
    category: 'PERSONAL PROJECT',
    logo: aurenLogo,
    logoAlt: 'AUREN 만년필 브랜드 로고',
    bgImage: aurenBg,
    overviewTitle: 'OVERVIEW',
    overviewText:
      '처음으로 완성한 개인 웹 작업물로, 가상 만년필 브랜드 AUREN의\n랜딩페이지입니다. 양피지 톤의 배경과 세리프 타이포그래피로 클래식하고 묵직한 무드를 담아냈으며,\nHeritage부터 Collection까지 브랜드의 감성이 자연스럽게 이어지도록 화면을 구성했습니다.',
    links: [
      {
        id: 'figma',
        label: 'Figma',
        href: 'https://www.figma.com/design/yPgxITVqnmrMoYJ1ibJw8b/%EC%A0%95%EB%9D%BC%EB%9D%BC-%ED%8C%8C%EC%9D%BC-ver-1?node-id=816-35&t=erjIBFhrnjo7Tvey-1',
      },
      {
        id: 'site',
        label: 'Site',
        href: 'https://auren-landing-page.vercel.app/',
      },
    ],
    btnBorderColor: '#CEA873',
    processTitle: 'PROCESS',
    processText: '개인작업 100%',
    programTitle: 'PROGRAM',
    programIcons: [
      { id: 'figma', label: 'Figma', icon: figmaIcon },
      { id: 'antigravity', label: 'Antigravity', icon: antigravityIcon },
      { id: 'chatgpt', label: 'ChatGPT', icon: chatGptIcon },
    ],
  },
  aurenDesignSection: {
    id: 'project-auren-design',
    category: 'PERSONAL PROJECT',
    bgImage: aurenDesignBg,
    designConcept: {
      title: 'DESGIN CONCEPT',
      paragraphs: [
        '만년필이 지닌 클래식하고 묵직한 감성을 살리기 위해 양피지 톤의 배경과 넉넉한 여백으로 화면을 구성했습니다.',
        '우드·골드 제품 비주얼과 흐르는 잉크 곡선에 시선이 자연스럽게 머물도록 정리하여,',
        '브랜드의 헤리티지를 차분하고 깊이 있게 경험할 수 있는 랜딩페이지를 구현했습니다.',
      ],
    },
    productDesign: {
      title: 'PRODUCT DESIGN',
      singleImage: aurenPen,
      singleAlt: 'AUREN 우드 배럴 만년필 제품 이미지',
    },
    typography: {
      title: 'TYPOGRAPHY',
      typoImage: aurenLogo,
      typoAlt: 'AUREN 타이포그래피 로고',
      paragraphs: [
        '단정하면서도 고전적인 곡선미가 살아 있는 세리프 서체 나눔명조를 메인 폰트로 사용했습니다.',
        '종이 위에 잉크로 정성스럽게 써 내려간 듯한 서정적인 인상을 더해 AUREN만의 클래식한 무드를 강조했습니다.',
      ],
    },
    usedColor: {
      title: 'USED COLOR',
      swatches: [
        { hex: '#482C0A', bg: '#482C0A', text: '#FFFFFF', border: 'none' },
        { hex: '#9A672A', bg: '#9A672A', text: '#FFFFFF', border: 'none' },
        {
          hex: '#F8F5F0',
          bg: '#F8F5F0',
          text: '#262626',
          border: '1px solid #DFDAD2',
        },
      ],
      caption:
        '깊은 에스프레소 브라운과 골드 앰버 따뜻한 아이보리 조합으로 양피지와 잉크, 우드 배럴의 클래식한 온기를 담았습니다.',
    },
  },
  projects: [],
};
