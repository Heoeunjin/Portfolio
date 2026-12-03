export const profile = {
  name: "허은진",
  title: "Frontend Developer",
  oneLiner:
    "실제로 굴러가는 서비스와 관리자 페이지를 만들며, 사용자와 운영자의 문제를 함께 해결하는 프론트엔드 개발자입니다.",
  summary: [
    "React와 Next.js(App Router)를 중심으로 웹 서비스를 개발하고 있는 프론트엔드 개발자입니다.",
    "AI 얼굴 비대칭 분석 서비스, 개발자 포트폴리오 플랫폼, 실제 운영 중인 전국마라톤협회 웹사이트 및 어드민, KSNET 고객확인(KYC) 본인인증 웹을 만들며 실제 사용자·운영자가 쓰는 화면을 설계하고 구현해왔습니다.",
    "빠르게 구현하는 것에서 끝나지 않고, 유지보수와 확장에 유리한 구조를 고민하는 것을 중요하게 생각합니다.",
  ],
  position: "Frontend Developer",
  education: "동양미래대학교 컴퓨터소프트웨어공학 전공 (2026년 2월 졸업 예정)",
  stacks: ["React", "Next.js (App Router)", "TypeScript", "Tailwind CSS"],
};

export const contactInfo = {
  // 실제 배포 전 여기 내용을 본인 정보로 수정하면 됩니다.
  phone: "010-3364-9061",
  email: "huehej0315@naver.com",
  github: "https://github.com/Heoeunjin",
};

export type ProjectType = "ai" | "platform" | "real-service";

export interface ProjectImage {
  title: string;
  description: string;
  src: string; // 이미지 경로
  fit?: "contain" | "cover"; // 기본: contain
  zoom?: number; // cover일 때 확대(예: 1.1)
}

export interface TeamMember {
  role: string;
  count: number;
}

export interface Project {
  id: string;
  type: ProjectType;
  title: string;
  shortDescription: string;
  iconSrc?: string; // 상세 페이지 상단 아이콘 (public 경로)
  hook: string;
  hookSubtitle?: string; // hook 아래 추가 설명
  badges: string[]; // 프로젝트 뱃지들
  period?: string;
  award?: string; // 수상 내역
  role: string;
  liveUrl?: string;
  githubUrl?: string;
  notionUrl?: string; // 노션 링크
  isRealService?: boolean; // 실제 운영 중인 서비스 여부
  // 상세 페이지용 데이터
  overview?: string; // 프로젝트 개요 (상세 페이지용)
  images?: ProjectImage[]; // 핵심 포인트 이미지들
  myRoleSummary?: string[]; // 내가 한 일 요약 (상세 페이지용)
  resultSummary?: string; // 결과/의미 요약 (상세 페이지용)
  teamInfo?: TeamMember[]; // 팀 구성 정보
  // 기존 필드들 (하위 호환성 유지)
  background: string;
  problem: string;
  myRole: string[];
  solution: string[];
  result: string[];
  learnings: string[];
  stack: string[];
}

export const projects: Project[] = [
  {
    id: "kma-marathon-renewal",
    type: "real-service",
    title: "전국마라톤협회(KMA) 웹사이트 리뉴얼",
    iconSrc: "/kma/KmaIcon.jpeg",
    hook: "❝ 관리자에서 대회 등록 → 대회 사이트가 자동 생성되는 구조 ❞",
    hookSubtitle: "실제 운영 중이며, 관리자·운영자가 매일 사용하는 서비스",
    badges: ["#실운영", "#관리자페이지", "#Next.js", "#디자인100%"],
    shortDescription:
      "실제 운영 중인 전국마라톤협회 메인 사이트와 대회별 사이트, 그리고 이를 관리하는 어드민을 디자인부터 프론트엔드 구현까지 담당한 프로젝트입니다.",
    role: "디자인 100% + Frontend 개발",
    isRealService: true,
    liveUrl: "",
    githubUrl: "",
    background:
      "기존 사이트는 정보 구조와 디자인이 오래되어, 참가자와 운영자 모두가 정보를 찾기 어렵고 유지보수가 불편한 상태였습니다.",
    problem:
      "새로운 대회가 열릴 때마다 개별 페이지를 일일이 작업해야 하는 비효율이 있었고, 운영팀이 직접 관리할 수 있는 어드민 환경이 부족했습니다.",
    myRole: [
      "메인 사이트, 대회별 사이트, 관리자 페이지의 Figma 디자인 100% 단독 진행",
      "Next.js 기반 관리자 페이지 퍼블리싱 및 API 연동",
      "대회 등록/수정/삭제와 대회별 사이트 자동 생성을 고려한 상태 관리 및 화면 설계",
      "운영 중 발생하는 CS 이슈에 대한 프론트엔드 측 분석 및 대응",
    ],
    solution: [
      "대회 정보 구조를 표준화해, 어드민에서 한 번 등록하면 메인 사이트와 대회별 상세 페이지에 자동으로 반영되도록 설계했습니다.",
      "운영자가 자주 사용하는 조건(대회 상태, 날짜, 지역 등)으로 필터링할 수 있는 테이블/검색/필터 UI를 구성했습니다.",
      "Tailwind 기반 디자인 시스템을 정의해, 신규 섹션과 페이지를 빠르게 추가할 수 있는 구조를 만들었습니다.",
    ],
    result: [
      "운영팀이 스스로 대회 정보를 추가·수정·관리할 수 있게 되어, 개발자 의존도가 줄어들었습니다.",
      "실제 운영 중인 서비스의 CS 이슈를 대응하며, 화면과 데이터 흐름을 함께 보는 관점을 익혔습니다.",
    ],
    learnings: [
      "운영자가 하루에도 여러 번 사용하는 화면은, 기능보다 흐름과 반복 작업 최소화가 더 중요하다는 것을 배웠습니다.",
      "디자인과 개발을 함께 담당하면, UI 시스템을 한 번 정의해두는 것만으로도 전체 작업 속도가 크게 향상된다는 경험을 했습니다.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "상태 관리 라이브러리"],
    // 상세 페이지용 데이터
    overview:
      "실제 운영 중인 협회 메인 사이트와 대회별 사이트, 관리자 페이지까지 디자인부터 프론트엔드 구현을 담당한 프로젝트",
    images: [
      {
        title: "리뉴얼 이전 사이트",
        description:
          "정보 위주의 구조로 가독성이 떨어지고, 모바일 환경과 최신 UX에 최적화되어 있지 않은 상태였습니다.",
        src: "/kma/before.png",
      },
      {
        title: "리뉴얼 이후 사이트",
        description:
          "실제 운영 환경을 고려해 정보 구조를 재설계하고, 모바일·데스크톱 모두에서 사용하기 쉬운 UI로 개선했습니다.",
        src: "/kma/after.jpeg",
      },
    ],
    myRoleSummary: [
      "메인 사이트 및 대회 사이트 UI/UX 전면 리뉴얼",
      "관리자 페이지 화면 설계 및 프론트엔드 구현",
      "대회 등록 시 사이트가 자동 생성되는 구조 구현",
      "실제 운영자 피드백을 반영해 반복 개선",
    ],
    resultSummary:
      "현재 실제 운영 중인 서비스이며, 관리자와 운영자가 매일 사용하는 화면을 직접 설계·구현했습니다. 단순 퍼블리싱이 아닌, 운영 구조를 이해한 프론트엔드 경험을 쌓았습니다.",
    teamInfo: [
      { role: "백엔드", count: 2 },
      { role: "프론트엔드", count: 3 },
    ],
  },
  {
    id: "ksnet-kyc",
    type: "real-service",
    isRealService: true,
    title: "KSNET CDD/KYC 본인인증 웹",
    hook: "❝ 중간에 나가도 이어서 진행되는 단계별 본인인증 ❞",
    hookSubtitle: "2026년 3월 한 달 동안 담당한 금융 본인인증 프론트엔드",
    badges: ["#VanillaJS", "#단계별UI", "#상태유지", "#Vercel"],
    shortDescription:
      "KSNET 고객확인제도(CDD)와 신원 확인(KYC)을 위한 단계별 본인인증 웹의 프론트엔드를 바닐라 자바스크립트로 구현했습니다.",
    role: "Frontend 개발",
    period: "2026.03",
    background:
      "금융 고객확인은 약관 동의, 정보 입력, 신원 증명처럼 단계가 길고, 중간에 입력이 끊기면 사용자가 이탈하기 쉬운 흐름입니다.",
    problem:
      "페이지를 이동하면 이전 단계의 입력값이 사라지고, 모바일 기본 선택 UI는 화면을 가렸습니다. KSNET API 명세와 실제 응답이 다른 항목도 있어 검증이 그대로 맞지 않았습니다.",
    myRole: [
      "약관 동의, 정보 입력, 신원 증명으로 나뉜 인증 단계의 화면과 진행 흐름 구현",
      "페이지를 옮겨도 입력이 남도록 sessionStorage로 단계별 상태를 유지",
      "단계마다 입력 검증과 예외 처리를 두고, 모바일에서는 기본 select 대신 Bottom Sheet로 선택 UI를 교체",
      "KSNET API 명세와 실제 응답이 어긋난 지점을 확인해 검증 로직을 맞춤",
      "Vercel에 연결해 프론트엔드 배포를 자동화",
    ],
    solution: [
      "한 화면에 몰아넣지 않고 단계를 나눠, 지금 어디까지 왔는지 보이게 구성했습니다.",
      "MPA로 페이지가 바뀌어도 sessionStorage에 단계 데이터를 남겨 입력값이 초기화되지 않게 했습니다.",
      "Express와 바닐라 자바스크립트만으로 화면과 검증을 나눠, 단계를 추가해도 파일을 따라갈 수 있는 구조로 정리했습니다.",
    ],
    result: [
      "프레임워크 없이 다단계 입력, 검증, 화면 전환을 직접 제어하는 인증 흐름을 한 달 안에 마무리했습니다.",
      "사용자가 중간에 벗어났다가 돌아와도 이전 입력을 이어서 진행할 수 있게 되었습니다.",
    ],
    learnings: [
      "KYC처럼 긴 입력은 기능 수보다, 단계를 나누고 입력 상태를 잃지 않는 것이 완료율에 더 가깝다는 것을 확인했습니다.",
    ],
    stack: ["Vanilla JS", "HTML", "CSS", "Express.js", "Vercel"],
    overview:
      "2026년 3월 한 달 동안, KSNET 고객확인(CDD/KYC) 본인인증 웹의 프론트엔드를 맡은 프로젝트입니다. React 없이 단계별 입력과 검증, 배포까지 직접 구성했습니다.",
    myRoleSummary: [
      "약관 동의, 정보 입력, 신원 증명으로 나뉜 인증 단계의 화면과 진행 흐름 구현",
      "페이지를 옮겨도 입력이 남도록 sessionStorage로 단계별 상태를 유지",
      "단계마다 입력 검증과 예외 처리를 두고, 모바일에서는 기본 select 대신 Bottom Sheet로 선택 UI를 교체",
      "KSNET API 명세와 실제 응답이 어긋난 지점을 확인해 검증 로직을 맞춤",
      "Vercel에 연결해 프론트엔드 배포를 자동화",
    ],
    resultSummary:
      "한 달 동안 바닐라 자바스크립트로 다단계 본인인증을 구현했습니다. 페이지를 이동해도 입력이 유지되고, 모바일에서도 선택을 끝까지 마칠 수 있는 흐름으로 정리했습니다.",
    teamInfo: [{ role: "프론트엔드", count: 2 }],
  },
  {
    id: "sandwich-portfolio-platform",
    type: "platform",
    title: "샌드위치 – 개발자 포트폴리오 플랫폼 (졸업작품)",
    iconSrc: "/sandwich/sandwich.png",
    hook: "❝ 노션·PPT 대신, 실제로 배포되는 개발자 포트폴리오 ❞",
    hookSubtitle: "개발자 포트폴리오를 '문서'가 아닌 '동작하는 웹서비스'로 전시하는 플랫폼",
    badges: ["#졸업작품", "#플랫폼기획", "#Frontend전반", "#React"],
    shortDescription:
      "개발자의 포트폴리오를 정적인 문서가 아닌, 실제 동작하는 웹사이트 형태로 전시할 수 있도록 하는 포트폴리오 플랫폼입니다.",
    period: "2025",
    award: "경진대회 장려상",
    role: "Frontend 전반 구현",
    liveUrl: "",
    githubUrl: "",
    background:
      "대부분의 개발자 포트폴리오는 노션, PPT, 스크린샷 위주로 구성되어 실제로 프로젝트를 사용해볼 수 없다는 한계가 있습니다.",
    problem:
      "정적인 포트폴리오의 한계를 해결하고, 간단한 정보 입력만으로 실제 서비스처럼 보이는 포트폴리오 사이트를 생성할 수 있는 플랫폼이 필요했습니다.",
    myRole: [
      "서비스 플로우와 화면 구조 설계, React 기반 프론트엔드 구현",
      "개발자가 입력해야 할 정보를 정의하고, 이를 기반으로 프로젝트 페이지를 생성하는 UX 설계",
      "향후 템플릿 확장을 고려한 컴포넌트 단위(섹션 기반) 레이아웃 설계",
    ],
    solution: [
      "프로젝트 생성 플로우를 기본 정보 → 기술/역할 → 링크/이미지의 3단계로 나눠, 한번에 너무 많은 입력을 요구하지 않도록 했습니다.",
      "각 프로젝트마다 고유 URL이 생성되도록 설계해, 실제 서비스처럼 프로젝트를 공유할 수 있도록 했습니다.",
      "프로젝트 상세 페이지를 헤더, 소개, 기술 스택, 갤러리 등 섹션 단위 컴포넌트로 나누어 템플릿 확장에 대비했습니다.",
    ],
    result: [
      "단순 CRUD 화면을 넘어서, 플랫폼 관점에서 도메인을 설계하고 흐름을 설계한 경험을 쌓았습니다.",
      "폼 구성과 검증 UX를 고민하면서, 사용자의 입력 피로도를 줄이는 방법을 체험적으로 익혔습니다.",
    ],
    learnings: [
      "‘무엇을 입력하게 할 것인가’를 먼저 정의하면, 이후 화면과 데이터 구조 설계가 자연스럽게 따라온다는 것을 배웠습니다.",
    ],
    stack: ["React", "TypeScript", "CSS-in-JS 또는 스타일 라이브러리"],
    // 상세 페이지용 데이터
    overview:
      "개발자의 포트폴리오를 PPT나 PDF가 아닌, 실제 동작하는 웹 서비스 형태로 전시할 수 있도록 만든 플랫폼입니다.",
    images: [
      {
        title: "메인 페이지",
        description:
          "포트폴리오를 '문서'가 아닌 하나의 서비스처럼 보여주는 구조로 설계했습니다.",
        src: "/projects/sandwich/main.jpg",
      },
      {
        title: "챌린지 페이지",
        description:
          "단순 나열이 아닌, 사용자가 참여하고 기록을 남길 수 있는 구조로 콘텐츠 몰입도를 높였습니다.",
        src: "/projects/sandwich/challenge.jpg",
      },
    ],
    myRoleSummary: [
      "전체 서비스 화면 흐름 및 UI 구조 설계",
      "메인, 상세, 챌린지 페이지 프론트엔드 구현",
      "사용자 행동 흐름을 고려한 컴포넌트 분리",
    ],
    resultSummary:
      "졸업작품으로 제작했으며, 실제 서비스 형태의 포트폴리오라는 콘셉트를 구현했습니다. 기획부터 프론트엔드까지 전반적인 구조 설계 경험을 쌓았습니다.",
    teamInfo: [
      { role: "백엔드", count: 2 },
      { role: "AI", count: 1 },
      { role: "프론트엔드", count: 2 },
    ],
  },
  {
    id: "ai-face-asymmetry",
    type: "ai",
    title: "AI 얼굴 비대칭 분석 웹사이트",
    iconSrc: "/FAIcial/FAIcial.png",
    hook: "❝ 사용자가 '결과를 이해하게 만드는' AI 분석 결과 시각화 UI ❞",
    badges: ["#Frontend단독", "#이미지업로드", "#결과시각화", "#UX중심"],
    shortDescription:
      "AI 분석 결과를 사용자가 직관적으로 이해할 수 있도록, 이미지 업로드부터 분석 결과 시각화까지의 프론트엔드 전 과정을 설계·구현한 얼굴 비대칭 분석 서비스입니다.",
    role: "Frontend 개발",
    liveUrl: "",
    githubUrl: "",
    background:
      "기존 얼굴 분석 서비스는 숫자나 텍스트 위주로 결과를 보여줘, 사용자가 어느 부분이 얼마나 비대칭인지 직관적으로 이해하기 어려웠습니다.",
    problem:
      "AI 모델이 계산한 비대칭 결과를 비전문가도 쉽게 이해할 수 있도록, 업로드부터 결과 확인까지의 UI/UX를 설계해야 했습니다.",
    myRole: [
      "프론트엔드 단독 구현 및 전체 흐름(업로드 → 분석 요청 → 결과 수신 → 시각화) 설계",
      "분석 결과를 숫자가 아닌 그래픽·레이블·비교 시각화로 표현하는 UX 설계",
      "에러/지연 상황에 대한 로딩·에러 상태 UI 구성",
    ],
    solution: [
      "이미지 업로드 → 분석 중 → 결과 화면까지 단계별 진행 상태를 명확히 보여주는 UI를 구성했습니다.",
      "비대칭 정도를 단순 퍼센트가 아닌 좌/우 얼굴 라인, 색상 게이지, 영역별 설명 텍스트로 함께 보여주었습니다.",
      "이미지 포맷/용량/네트워크 에러를 구분해, 사용자가 어떤 행동을 다시 해야 하는지 알 수 있는 에러 메시지를 설계했습니다.",
    ],
    result: [
      "실제 사용자 테스트를 통해, 결과 화면만 보고 어느 쪽이 얼마나 비대칭인지 설명할 수 있는지 확인하며 UI를 개선했습니다.",
      "AI 모델 자체를 만들지 않더라도, 응답 데이터 구조에 대한 이해가 프론트엔드에서 중요하다는 것을 체감했습니다.",
    ],
    learnings: [
      "데이터 구조를 먼저 이해하고 UI를 설계하면, 이후 기능 확장(히스토리, 공유, 비교 등)에 훨씬 유리하다는 것을 배웠습니다.",
    ],
    stack: ["React 또는 Next.js", "TypeScript", "CSS / Tailwind"],
    // 상세 페이지용 데이터
    overview:
      "AI 분석 결과를 사용자가 직관적으로 이해할 수 있도록 시각화에 집중한 프론트엔드 프로젝트입니다.",
    images: [
      {
        title: "분석 시작 화면",
        description:
          "사용자가 별도 설명 없이도 바로 분석을 시작할 수 있도록 최소한의 UI로 구성했습니다.",
        src: "/projects/ai-face/start.jpg",
      },
      {
        title: "분석 진행 화면",
        description:
          "분석 대기 중 이탈을 방지하기 위해 진행 상태를 명확하게 전달하도록 설계했습니다.",
        src: "/projects/ai-face/loading.jpg",
      },
      {
        title: "분석 결과 화면",
        description:
          "수치만 나열하는 대신, 시각적인 요소를 활용해 결과를 한눈에 이해할 수 있도록 구성했습니다.",
        src: "/projects/ai-face/result.jpg",
      },
    ],
    myRoleSummary: [
      "이미지 업로드부터 결과 화면까지 전체 UX 설계",
      "AI 분석 결과를 시각화하는 UI 구현",
      "사용자 이해도를 높이기 위한 화면 구성 개선",
    ],
    resultSummary:
      "프론트엔드 단독 구현 프로젝트로, 기술 결과를 사용자 관점으로 풀어낸 경험을 쌓았습니다. UX 중심의 UI 설계 역량을 강화했습니다.",
    teamInfo: [
      { role: "DevOps", count: 1 },
      { role: "AI", count: 1 },
      { role: "프론트엔드", count: 1 },
    ],
  },
];

export const skills = {
  frontend: [
    "React / Next.js(App Router)를 사용해 프로젝트 단위로 라우팅과 레이아웃을 설계합니다.",
    "도메인 모델(프로젝트, 대회, 사용자 등)을 타입으로 정의해 컴포넌트 간 데이터 전달을 명확히 합니다.",
  ],
  styling: [
    "Tailwind CSS로 색상/타이포 스케일을 정의하고 재사용 가능한 UI 컴포넌트를 구성합니다.",
    "Figma에서 화면 플로우와 컴포넌트를 먼저 설계하고 이를 개발에 반영한 경험이 있습니다.",
  ],
  stateAndApi: [
    "관리자 페이지에서 필터/검색/페이지네이션이 있는 테이블을 구현하며 URL 쿼리 기반 상태 관리를 사용한 경험이 있습니다.",
    "로딩/에러/빈 상태를 별도로 설계하며 API 연동을 진행합니다.",
  ],
  etc: [
    "Git / GitHub를 사용한 브랜치 기반 협업 경험",
    "실제 서비스 운영 환경에서 발생하는 이슈를 확인하고 개선한 경험",
  ],
};

export const experiences = {
  frontend: [
    "KSNET CDD/KYC 본인인증 웹 프론트엔드 개발 (2026.03)",
    "AI 얼굴 비대칭 분석 웹 서비스 프론트엔드 개발",
    "개발자 포트폴리오 플랫폼(샌드위치) 졸업작품 프론트엔드 구현",
    "전국마라톤협회(KMA) 메인/대회/어드민 웹사이트 리뉴얼 디자인 및 프론트엔드 개발",
  ],
  partTime: {
    title: "올리브영 메이트 (2년 6개월)",
    description:
      "2년 6개월간 올리브영 메이트로 근무하며 다양한 고객을 직접 응대했고, 상황별로 문제를 빠르게 정리하고 해결하는 능력을 키웠습니다. 손님들이 무엇을 불편해하고 어떤 순간에 만족하는지 가까이에서 보면서, 서비스에서는 작은 화면·동선 차이가 경험을 크게 바꾼다는 걸 몸으로 배웠습니다.",
    devConnection: [
      "사용자가 어디에서 불편을 느끼는지 직접 보고 들은 경험 덕분에, 화면 설계 시 사용자의 시선과 행동을 자연스럽게 상상하게 되었습니다.",
      "반복적으로 발생하는 문의 패턴을 보며, 프로세스나 화면 구조로 문제를 줄이는 방법을 고민하게 되었습니다.",
      "바쁜 시간대에도 동료들과 역할을 나누고 소통한 경험이 있어, 개발에서도 기획/디자인/백엔드와의 협업을 자연스럽게 받아들입니다.",
    ],
  },
};

