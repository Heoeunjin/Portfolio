export const profile = {
  name: "허은진",
  title: "Frontend Developer",
  oneLiner:
    "실제로 굴러가는 서비스와 관리자 페이지를 만들며, 사용자와 운영자의 문제를 함께 해결하는 프론트엔드 개발자입니다.",
  summary: [
    "React와 Next.js(App Router)를 중심으로 웹 서비스를 개발하고 있는 프론트엔드 개발자입니다.",
    "실제 운영 중인 전국마라톤협회 웹사이트 및 어드민, KSNET 고객확인(KYC) 본인인증 웹을 만들며 실제 사용자·운영자가 쓰는 화면을 설계하고 구현해왔습니다.",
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

export type ProjectType = "real-service";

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

