/**
 * 포트폴리오 콘텐츠 데이터
 *
 * 기준: 포트폴리오 웹사이트 콘텐츠 기획서 (2026.12.15)
 * - 각 프로젝트의 `links.github`, `links.site`에 공개 확인된 주소를 넣으면
 *   상세 페이지에 버튼이 표시된다. 비워 두면 버튼이 숨겨진다.
 *   확인 전 링크와 작업용 메모는 저장소에 올리지 않는 content-notes.local.md에 보관한다.
 * - 측정되지 않은 수치나 성과는 추가하지 않는다.
 */

export const profile = {
  name: "허은진",
  nameEn: "Heo Eunjin",
  title: "Frontend Developer",
  headline: "서비스 설계부터 개발, 운영까지 경험한 프론트엔드 개발자 허은진입니다.",
  intro:
    "React와 Next.js를 중심으로 실제 운영 서비스를 개발합니다. 인증·결제·관리자 시스템을 구현하며 복잡한 서비스 요구사항을 화면과 로직으로 연결하고, 운영 과정에서 발생하는 오류와 예외 상황을 분석하고 개선합니다.",
  about: [
    "React, Next.js, TypeScript를 기반으로 사용자 웹사이트와 관리자 시스템을 개발해 왔습니다.",
    "Figma를 활용한 UI/UX 설계, 단계형 신청 및 인증, 외부 결제 서비스 연동, 서버 데이터 관리, 오류 대응까지 실제 서비스 개발 과정에 참여했습니다.",
    "고객사와 요구사항을 협의하고 백엔드 개발자와 API 계약 및 예외 상황을 조율한 경험이 있습니다.",
    "기능의 정상 흐름뿐 아니라 실패·재진입·재시도 등 예외 상황에서도 사용자가 필요한 작업을 이어갈 수 있도록 구현하는 데 관심이 있습니다.",
  ],
};

export const contactInfo = {
  email: "huhej0315@gmail.com",
  github: "https://github.com/Heoeunjin",
};

export interface Capability {
  title: string;
  description: string;
}

/** 홈 핵심 역량 카드 */
export const capabilities: Capability[] = [
  {
    title: "Frontend Architecture",
    description: "App Router 기반 영역 분리, 공통 컴포넌트와 훅, API·상태관리 구조",
  },
  {
    title: "Authentication & Payment",
    description: "OTP, 토큰 갱신, KYC 인증, Toss Payments 비회원 결제와 예외 처리",
  },
  {
    title: "Business Logic",
    description: "개인·단체 신청, 주문 상태, 인증 및 검수 상태, 관리자 시스템",
  },
  {
    title: "UI/UX & Operations",
    description: "Figma UI/UX 설계, 모바일 브라우저 대응, 고객사·백엔드 협의 및 운영 오류 분석",
  },
];

export interface SkillGroup {
  title: string;
  items: string[];
  note?: string;
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript (Vanilla JS)"],
  },
  {
    title: "State / API",
    items: ["TanStack React Query", "Zustand", "Context API", "fetch", "Axios"],
  },
  {
    title: "Markup & Styling",
    items: ["HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Collaboration & Design",
    items: ["Git", "GitHub", "Figma", "Jira", "Notion"],
  },
  {
    title: "Integration / Browser",
    items: ["REST API", "Toss Payments", "OTP", "VisualViewport", "sessionStorage"],
    note: "학부 프로젝트 경험: WebSocket/STOMP, SSE, FCM, OAuth 2.0",
  },
  {
    title: "Development / Deployment",
    items: ["pnpm", "Vercel"],
    note: "팀 배포 환경 활용: Docker, Nginx, GitHub Actions",
  },
];

export interface WorkExperience {
  company: string;
  role: string;
  period: string;
  items: string[];
}

export const workExperiences: WorkExperience[] = [
  {
    company: "TeamBrain",
    role: "Frontend Developer",
    period: "2025.09 ~ 현재",
    items: [
      "실제 운영 웹서비스의 사용자 화면 및 관리자 기능 개발",
      "Figma UI/UX 설계, 프론트엔드 구조 구성, API 연동 및 상태관리",
      "사용자 인증, 참가신청, 결제, 신청조회·수정·환불, AI 판독 결과 연동",
      "고객사와 요구사항·운영 정책 협의, 백엔드와 API 요청/응답 및 오류 원인 확인",
      "운영 오류 재현·분석 및 프론트엔드 수정, 테스트·운영 환경 검증 및 배포 흐름 활용",
    ],
  },
];

export interface Education {
  school: string;
  major: string;
  items: string[];
}

export const education: Education = {
  school: "동양미래대학교",
  major: "컴퓨터소프트웨어공학과",
  items: ["전문학사 졸업 2025.02", "학사학위 취득 2026.02"],
};

/** 기획서에 없는 기존 콘텐츠. 화면에 표시하지 않고 보관만 한다. */
export const archivedExperience = {
  title: "올리브영 메이트 (2년 6개월)",
  description:
    "2년 6개월간 올리브영 메이트로 근무하며 다양한 고객을 직접 응대했고, 상황별로 문제를 빠르게 정리하고 해결하는 능력을 키웠습니다.",
};

export interface ProjectImage {
  title: string;
  description: string;
  src: string;
  /** 원본 가로·세로 픽셀. 있으면 상세 화면에서 원본 비율 그대로 표시 */
  width?: number;
  height?: number;
}

export interface ProjectLinks {
  /** GitHub 저장소 주소 (공개 저장소만) */
  github: string;
  /** 서비스·배포 사이트 주소 */
  site: string;
}

export interface ProjectCase {
  title: string;
  problem: string;
  solution: string[];
  result: string;
  /** 흐름 도식 단계. 마지막 단계가 강조 표시된다 */
  flow?: FlowStep[];
  /** 크게 보여줄 결과 수치 */
  stats?: CaseStat[];
}

export interface FlowStep {
  label: string;
  detail?: string;
}

export interface CaseStat {
  label: string;
  value: string;
  note?: string;
}

export interface Project {
  id: string;
  title: string;
  period: string;
  category: string;
  team?: string;
  /** 프론트엔드 작업 중 본인 기여도 (예: "60%") */
  contribution?: string;
  role: string;
  iconSrc?: string;
  /** 목록 카드 대표 이미지 */
  thumbnail?: string;
  /** 썸네일 원본 비율. 모바일 카드 이미지 영역 높이를 맞출 때 사용 (기본: wide) */
  thumbnailShape?: "wide" | "standard" | "portrait";
  /** 카드 한 줄 소개 */
  summary: string;
  /** 카드 핵심 기여 2~3줄 */
  highlights: string[];
  /** 카드에 노출할 핵심 기술 4~6개 */
  cardStack: string[];
  /** 상세 페이지 기술 전체 */
  stack: string[];
  overview: string;
  contributions: string[];
  architecture: string[];
  cases: ProjectCase[];
  /** 상세 페이지 더보기 영역 */
  extras: string[];
  images: ProjectImage[];
  links: ProjectLinks;
}

export const projects: Project[] = [
  {
    id: "kma-marathon-renewal",
    title: "전국마라톤협회 (KMA) 서비스 리뉴얼",
    period: "2025.07 ~ 현재",
    category: "실무 · 운영 서비스 리뉴얼",
    team: "프론트엔드 2명, 백엔드 2명",
    contribution: "60%",
    role: "프론트엔드 개발 · UI/UX 설계. 메인·대회·관리자 UI/UX 설계, 관리자 화면 개발 및 API 연동 전담",
    iconSrc: "/projects/kma-marathon-renewal/icon.jpeg",
    thumbnail: "/projects/kma-marathon-renewal/home.webp",
    thumbnailShape: "standard",
    summary:
      "마라톤 대회 안내부터 개인·단체 참가신청, 대회별 사이트 구성, 관리자 운영까지 지원하는 실제 서비스의 UI/UX 및 프론트엔드 리뉴얼",
    highlights: [
      "Figma 기반 메인·대회·관리자 UI/UX 설계",
      "관리자 화면 개발 및 API 연동·상태관리 담당",
      "이미지 업로드 WebP 자동 압축으로 배너 용량 약 98% 감소",
    ],
    cardStack: ["Next.js", "TypeScript", "TanStack Query", "Zustand", "Tailwind CSS", "Figma"],
    stack: [
      "Next.js 14 (App Router)",
      "TypeScript",
      "Zustand",
      "TanStack React Query v5",
      "fetch",
      "Tailwind CSS",
      "Figma",
      "GitHub",
    ],
    overview:
      "협회 메인 사이트, 대회별 미니사이트, 개인·단체 참가신청과 관리자 시스템을 리뉴얼했습니다. 대회 등록 정보에 따라 대회별 페이지를 구성하고, 사용자 신청과 운영자 업무를 연결하는 화면을 개발했습니다.",
    contributions: [
      "Figma 기반 메인·대회·관리자 UI/UX 설계",
      "사용자·관리자 서비스 개발, 관리자 퍼블리싱 및 API 연동·상태관리 담당",
      "관리자 대회 등록 정보를 활용한 대회별 사이트 구성",
      "개인·단체 참가신청, 조회 및 수정, 휴대폰 OTP, 회원가입 및 비밀번호 재발급",
      "관리자 대회·참가자 관리, 통계 및 환불 통계, 게시판, 엑셀 입금 검증 결과 UI, 전체/대회별 알림 기능",
      "CS 오류 재현, Network 요청/응답 분석, CORS·500·503 등 운영 이슈 확인과 백엔드 협의",
    ],
    architecture: [
      "하나의 Next.js App Router에서 main / event / admin 라우팅과 레이아웃을 구분하고 공통 UI만 공유하는 팀 구조",
      "Zustand로 사용자·관리자 인증 상태와 회원가입 단계를 관리하고, React Query로 대회·참가자 등 서버 데이터 조회와 캐싱, mutation 이후 캐시를 관리",
      "주요 API는 fetch 기반 공통 요청 래퍼로 관리하며 사용자·관리자 API를 분리",
      "401 응답은 로그아웃, 403 응답에서 갱신 가능 여부에 따라 토큰 갱신 후 원 요청을 1회 재시도. 토큰 발급·검증과 권한은 서버 책임",
      "동시 갱신 요청 큐, 사용자·관리자 별도 인증 스토어, 탭 간 로그아웃 동기화",
    ],
    cases: [
      {
        title: "관리자 이미지 업로드 WebP 자동 압축",
        problem:
          "관리자가 올린 대회 배너가 원본 그대로 저장·제공되어, 배너 한 장이 19.9MB에 달했습니다. AWS 비용에서도 S3 비중이 가장 컸습니다.",
        solution: [
          "관리자 이미지 업로드 시 WebP 자동 압축 적용",
          "신규 업로드부터 적용되므로, 방문량이 많은 대회 배너는 다시 업로드·저장해야 용량이 줄어드는 점을 함께 정리",
        ],
        result:
          "19.9MB 배너가 352KB로 약 98% 줄었습니다. 팀의 CDN 적용과 함께 12월 예상 AWS 비용이 전월 대비 약 46% 감소했습니다 (2026.12.16 AWS 비용 예상치 기준).",
        flow: [
          { label: "관리자 이미지 업로드" },
          { label: "WebP 자동 압축" },
          { label: "저장 · 제공", detail: "19.9MB → 352KB" },
        ],
        stats: [
          { label: "원본 JPG", value: "19.9MB" },
          { label: "WebP 압축 후", value: "352KB", note: "약 98% 감소" },
          { label: "12월 예상 AWS 비용", value: "-46%", note: "전월 대비, CDN 적용 포함" },
        ],
      },
      {
        title: "공통 조회 훅으로 API 중복 호출 경로 제거",
        problem:
          "대회 레이아웃·히어로·참가신청 화면에서 대회 이미지, 대회 상세, 방문자 수를 각각 따로 요청하고 있었습니다.",
        solution: [
          "usePublicEventData 훅과 공통 queryKey(publicEventQueryKeys)로 조회 경로를 통합",
          "같은 queryKey의 캐시를 화면들이 공유하도록 구성",
        ],
        result:
          "화면마다 흩어져 있던 조회 경로를 공통 훅과 서비스 중심으로 정리하고 중복 호출 경로를 제거했습니다.",
        flow: [
          { label: "Layout · Hero · Registration", detail: "화면마다 각각 요청" },
          { label: "공통 조회 훅", detail: "publicEventQueryKeys로 통일" },
          { label: "공유 캐시", detail: "같은 queryKey 캐시 공유" },
          { label: "API", detail: "중복 호출 경로 제거" },
        ],
      },
      {
        title: "관리자 파일 요청의 토큰 갱신 누락 보완",
        problem:
          "엑셀 다운로드와 에디터 이미지 업로드는 일반 요청 래퍼를 거치지 않아, 만료된 토큰을 그대로 전달할 수 있었습니다.",
        solution: [
          "adminAuthFetch를 도입해 토큰 만료 30초 전부터 미리 갱신",
          "인증 오류가 나면 갱신 후 재요청하는 흐름을 파일 요청에도 동일하게 적용",
        ],
        result: "공통 인증 처리를 거치지 않던 파일 요청 경로를 보완했습니다.",
        flow: [
          { label: "파일 요청", detail: "엑셀 다운로드 · 에디터 이미지 업로드" },
          { label: "adminAuthFetch", detail: "만료 30초 전 미리 갱신" },
          { label: "인증 오류 시", detail: "토큰 갱신 후 재요청" },
        ],
      },
    ],
    extras: [
      "단체 수정 시 전송에서 제외된 신청 소유자를 고려해 서버 검증 오류 인덱스를 화면 참가자 번호로 매핑",
      "종목 이름을 바꾸면 삭제로 처리되던 문제를 기존 종목 ID를 우선 참조해 수정으로 전송하도록 개선",
      "성별 값과 폼 값을 정규화하고, 알 수 없는 값을 특정 성별로 강제하지 않도록 처리",
      "관리자 대회 선택 드롭다운의 서버 검색·더보기를 공통 훅(useAdminEventSelect)으로 정리 (infinite query, debounce)",
      "사용자·관리자 별도 인증 스토어와 탭 간 로그아웃 분리, 새로고침 시 인증 상태 초기화 문제 대응",
      "리치텍스트 렌더링 전 HTML 정제(DOMPurify), 공통 에러 토스트와 중복 메시지 억제",
      "플로팅 UI와 푸터가 겹치는 문제 완화 및 모바일 브라우저 대응",
    ],
    images: [
      {
        title: "협회 메인 화면",
        description: "리뉴얼한 협회 메인 사이트 첫 화면과 주요 대회 일정 영역입니다.",
        src: "/projects/kma-marathon-renewal/home.webp",
        width: 2000,
        height: 1498,
      },
      {
        title: "대회별 사이트",
        description: "관리자에 등록한 대회 정보로 구성되는 대회별 미니사이트 예시입니다.",
        src: "/projects/kma-marathon-renewal/event-site.webp",
        width: 2000,
        height: 1117,
      },
      {
        title: "관리자 대시보드",
        description: "문의·접수 대회·현금영수증 대기 현황과 방문자 추이를 한 화면에서 확인하는 관리자 첫 화면입니다.",
        src: "/projects/kma-marathon-renewal/admin-dashboard.webp",
        width: 2048,
        height: 1143,
      },
      {
        title: "리뉴얼 이전 메인 화면",
        description: "리뉴얼 전 협회 메인 사이트입니다.",
        src: "/projects/kma-marathon-renewal/before.webp",
        width: 2000,
        height: 1821,
      },
    ],
    links: {
      github: "",
      site: "https://mara1080.com/",
    },
  },
  {
    id: "marvel-run",
    title: "MARVEL RUN 2026 공식 웹사이트",
    period: "2026.09 ~ 2026.10",
    category: "실무 · 오프라인 러닝 행사 신규 구축",
    team: "프론트엔드 2명",
    contribution: "50%",
    role: "프론트엔드 개발. 참가신청·결제·신청조회 UI 및 관리자 인증 연동, 모바일 UX·접수 일정 관리",
    thumbnail: "/projects/marvel-run/home.webp",
    summary:
      "마블런 2026 공식 웹사이트의 개인·단체 참가신청, 비회원 결제, 신청조회 및 운영 일정 제어를 구현했습니다.",
    highlights: [
      "개인·단체 단계형 신청 폼과 Toss Payments 비회원 결제 흐름",
      "결제 취소·실패 후에도 같은 신청 흐름의 주문 정보 유지",
      "iOS Safari 가상 키보드와 결제 모달 대응",
    ],
    cardStack: ["Next.js", "React", "TypeScript", "Toss Payments", "TanStack Query", "Zustand"],
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "pnpm",
      "fetch",
      "Toss Payments",
      "sessionStorage",
      "VisualViewport",
      "TanStack React Query (관리자)",
      "Zustand (관리자)",
      "Kakao Maps",
      "GitHub",
    ],
    overview:
      "대회 안내, 기념품, 개인·단체 참가신청, 온라인 결제, 신청조회, 커뮤니티 및 관리자 운영을 지원하는 공식 웹사이트를 신규 구축했습니다. 공개 서비스와 관리자 영역을 분리하며, 버추얼런과 같은 저장소를 사용합니다.",
    contributions: [
      "개인·단체 단계형 신청 폼, 필수 약관, 보호자 동의, 단체장 제한, 단체명·계정 중복 검사, 신청 옵션 조회 오류 안내",
      "서버 주문정보 기반 Toss Payments 비회원 결제와 신청만 제출·결제·실패·취소·재결제 분기",
      "신청조회·수정·환불·재결제 기능, 외부결제 주문의 온라인 처리 제한",
      "데스크톱 결제 모달과 모바일 별도 결제 페이지, 가상 키보드 대응, 단체 테이블의 반응형 카드 전환",
      "커밍순/본사이트 전환, 지정 시각 접수 UI 자동 오픈, 배경음악 제어",
      "관리자 401 토큰 갱신 실패와 세션 만료 안내 중복 방지",
      "테스트·운영 환경 활용 및 후속 행사 사이트 운영 문서 작성",
    ],
    architecture: [
      "Next.js App Router 정적 빌드(output: export). 커밍순 / main / virtual-run / admin 영역과 레이아웃을 분리하고, 정적 빌드 결과물을 Docker·Nginx로 제공하는 팀 환경",
      "공개 영역: fetch 공통 요청 함수와 서비스 모듈, 로컬 훅·상태, sessionStorage, Context",
      "관리자 영역: 관리자 전용 요청 함수, React Query 서버 데이터 캐싱, Zustand 관리자 인증 상태. 공개·관리자 API 분리",
      "공통 컴포넌트(PaymentWidget, SheetModal, KeyboardInset 등)와 공통 훅(useRegistrationOptions, useRegistrationOpen 등)",
    ],
    cases: [
      {
        title: "결제 페이지 이동과 실패 이후의 주문 상태 유지",
        problem:
          "모바일은 별도 결제 페이지로 이동하고 데스크톱은 시트 모달을 사용해, 페이지가 바뀌어도 주문정보를 전달해야 했습니다. 결제를 취소하거나 실패한 뒤에도 같은 신청 흐름에서 주문을 새로 만들지 않아야 했습니다.",
        solution: [
          "서버가 돌려준 주문번호·주문명·결제금액으로 공통 PaymentWidget의 비회원 결제 요청을 구성",
          "sessionStorage로 결제 대기 정보를 전달하고, 같은 신청 흐름에서 이미 만든 주문 응답을 재사용",
          "요청 중에는 버튼을 잠그고, 결제 성공 후 서버 승인이 끝나면 대기 정보를 삭제",
          "신청조회에서 재결제한 경우 승인 후 조회 데이터를 갱신",
        ],
        result:
          "페이지별 결제 처리 경로를 하나로 공유하고, 같은 신청 흐름에서 불필요한 신규 주문 요청을 제한했습니다. 결제 승인과 최종 주문 상태 검증은 백엔드와 PG사 책임입니다.",
        flow: [
          { label: "신청" },
          { label: "서버 주문정보" },
          { label: "sessionStorage", detail: "대기 주문정보 보관" },
          { label: "Toss 결제" },
          { label: "결과 처리", detail: "취소·실패: 주문정보 유지 / 성공: 서버 승인 후 대기정보 삭제" },
        ],
      },
      {
        title: "사이트 공개와 참가신청 시작 시각 분리",
        problem:
          "정적 빌드에서는 환경변수가 빌드 시점에 고정되어, 접수 시작 순간에 설정을 바꾸려면 다시 빌드해야 할 수 있었습니다.",
        solution: [
          "사이트 공개 모드와 참가신청 모드(종료 / 즉시 / 지정 시각), 예정 시각을 분리",
          "현재 시각과 타이머로 예정 시각에 접수 UI를 자동으로 전환",
        ],
        result:
          "미리 정해 둔 오픈 시각의 화면 전환에는 별도 재배포가 필요하지 않습니다. 설정값 자체를 바꿀 때는 재빌드가 필요하고, 실제 접수 가능 여부는 서버가 검증합니다.",
      },
      {
        title: "모바일 가상 키보드와 결제 모달 대응",
        problem:
          "iOS Safari에서 가상 키보드가 올라오면 입력 필드와 버튼이 가려지고 빈 배경이 보였습니다. 결제 모달에서는 결제 위젯·약관 영역과 버튼 영역의 스크롤이 엉켰습니다.",
        solution: [
          "VisualViewport의 높이·offset과 포커스된 요소 위치로 화면 위치를 보정하고, 키보드 애니메이션 시점에 대응",
          "결제 모달을 결제 위젯·약관 영역과 하단 결제 버튼 영역으로 분리",
        ],
        result: "키보드가 올라온 상태에서도 입력 영역과 결제 버튼에 접근할 수 있는 구조로 수정했습니다.",
      },
    ],
    extras: [
      "서버가 알려주는 신청 상태·정책에 따라 수정·환불·재결제 버튼을 분기. 외부결제 주문은 온라인 처리 제한. 권한 최종 판정은 서버",
      "보호자 동의와 미성년 참가자 검증, 신청 옵션 API 실패 안내, 결제 전 확인 모달",
      "관리자 401 처리: 갱신 잠금(refreshLock), 원 요청 재시도, 갱신 실패 시 세션 만료 안내 모달 중복 방지, 세션·Query 캐시 정리",
      "브라우저 자동재생 정책에 맞춰 배경음악은 사용자 동작 이후 재생하고, 관리자 영역과 모달 상태에 따라 플레이어 제어",
      "develop 테스트 / main 운영 배포 환경 활용. 인프라 구축은 팀 작업이며 프론트엔드 검증과 운영 문서 작성을 담당",
    ],
    images: [
      {
        title: "공식 웹사이트 메인",
        description: "MARVEL RUN 2026 공식 웹사이트 첫 화면입니다.",
        src: "/projects/marvel-run/home.webp",
        width: 2048,
        height: 1142,
      },
      {
        title: "결제 모달",
        description: "신청 정보 확인 후 결제 수단을 선택하는 비회원 결제 모달입니다.",
        src: "/projects/marvel-run/payment-modal.webp",
        width: 2048,
        height: 1139,
      },
    ],
    links: {
      github: "",
      site: "https://marathontest2026.duckdns.org",
    },
  },
  {
    id: "marvel-run-virtual",
    title: "MARVEL RUN VIRTUAL",
    period: "2026.11 ~ 현재",
    category: "실무 · 러닝 기록·SNS 인증 서비스",
    team: "프론트엔드 2명",
    contribution: "50%",
    role: "프론트엔드 개발. 참가자 인증 및 관리자 검수 UI, 서버 판독 API 연동, 요구사항 협의",
    thumbnail: "/projects/marvel-run-virtual/home.webp",
    summary:
      "러닝 기록 및 SNS 인증 이미지 제출, AI 판독 결과 확인, 관리자 수동 검수 및 재제출을 지원하는 버추얼런 서비스",
    highlights: [
      "완주·키트 SNS·완주 SNS 인증 제출 UI",
      "서버 AI 판독 결과와 관리자 수동 검수 화면 연결",
      "인증 상태에 따른 재제출·제출 제한 처리",
    ],
    cardStack: ["Next.js", "React", "TypeScript", "TanStack Query", "Zustand", "REST API"],
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "REST API / fetch",
      "Context API",
      "sessionStorage",
      "TanStack React Query (관리자)",
      "Zustand (관리자)",
      "이미지 업로드",
      "Gemini 기반 서버 AI 판독 연동",
    ],
    overview:
      "참가자가 러닝 기록이나 SNS 인증 이미지를 제출하고 인증 결과를 확인하는 서비스입니다. AI 자동 판독 결과와 관리자 수동 검수를 연결하고, 완주증과 리워드 관련 기능을 지원합니다. 기존 마블런과 저장소를 공유하며 버추얼런 전용 영역을 분리했습니다. AI 모델은 직접 개발하지 않았습니다.",
    contributions: [
      "완주 인증: 러닝 기록 스크린샷, 운동 날짜·기록 측정 기기 등 입력, 승인 이후 완주증 관련 UI",
      "키트 SNS 인증: 기념품 인증 이미지와 필수 해시태그 등 검수 조건에 맞춘 제출 UI",
      "완주 SNS 인증: 5km 이상 러닝 기록과 필수 해시태그 기준 안내, 게시물 이미지·링크 제출, 완주 승인 선행 조건",
      "이미지 업로드, 개인정보 수집 및 자동 판독을 위한 국외 이전 동의 UI, 인증 결과와 반려 사유 표시",
      "관리자 제출 이미지·판독 결과·상태 변경·검수 이력 UI, 자동 판독 실패 시 수동 검수 흐름",
      "다중 주문, 구매자와 실제 참가자 데이터 구분, 취소 주문의 인증 제한, 차수별 인증 기간 표시",
      "반려 이후 재제출, 진행 중·취소·이전 제출 상태에 따른 변경 제한",
      "고객사·기획·백엔드와 차수, 인증 기간, 필수 해시태그, 완주증 표시 데이터, 배번호 정책 협의",
    ],
    architecture: [
      "마블런과 같은 Next.js 저장소에서 버추얼런 전용 영역을 분리",
      "참가자 화면은 fetch 기반 REST API, Context API, sessionStorage로 상태를 관리",
      "관리자 검수 화면은 React Query로 서버 데이터를 캐싱하고 Zustand로 관리자 인증 상태를 관리",
    ],
    cases: [
      {
        title: "AI 판독 결과와 관리자 수동 검수 연결",
        problem:
          "자동 판독만으로 모든 제출을 처리할 수 없어서, 인증 조건을 충족하지 못한 경우와 판독 자체가 실패한 경우를 구분해야 했습니다.",
        solution: [
          "이미지 제출 API의 서버 응답을 참가자 화면과 관리자 검수 화면에 연동하고 판독 결과·사유를 표시",
          "검수가 필요한 건은 관리자 수동 검수 흐름으로 연결",
        ],
        result: "참가자는 자동 판독 결과를 확인하고, 운영자는 같은 제출 건을 수동으로 검수할 수 있는 UI를 함께 제공합니다.",
        flow: [
          { label: "이미지 제출" },
          { label: "서버 AI 판독" },
          { label: "결과 분기", detail: "충족·미충족: 참가자 결과 안내 / 판독 실패·검수 필요: 관리자 수동 검수" },
        ],
      },
      {
        title: "다중 주문과 인증 화면 전환",
        problem:
          "한 구매자가 여러 티켓을 주문할 수 있고 구매자와 참가자 정보가 다를 수 있어, 인증 종류와 주문별 제출 가능 여부를 함께 관리해야 했습니다.",
        solution: [
          "구매자·참가자 데이터와 화면을 구분하고, 다중 주문 선택 UI와 취소 주문의 인증 제한을 적용",
          "완주·SNS 인증 종류를 URL 쿼리에 반영하고 useSearchParams와 화면 상태를 동기화",
        ],
        result: "주문별 정보와 인증 종류를 구분해 보여주고, URL 기반 화면 전환과 뒤로가기 복원을 지원합니다.",
      },
      {
        title: "인증 상태에 따른 재제출과 제출 제한",
        problem:
          "반려된 인증을 다시 제출하는 흐름과, 앞선 인증이 승인되기 전에는 다음 인증을 제출할 수 없는 순서를 UI에서 안내해야 했습니다.",
        solution: [
          "반려 사유를 표시하고, 다시 제출 버튼으로 입력 폼을 초기화해 재제출 모드로 전환",
          "완주 인증 승인 전에는 완주 SNS 제출 버튼을 비활성화하고 선행 조건을 안내",
        ],
        result:
          "인증 순서와 상태에 따른 사용자 동작을 UI에서 구분했습니다. 실제 제출 권한은 서버가 검증합니다.",
      },
    ],
    extras: [
      "보유 티켓을 차수별로 묶어 인증 가능 기간과 상태를 보여주는 아코디언 UI, 기간 경계 안내 개선",
      "구매자·참가자 정보를 분리한 관리자 상세 및 마이페이지 주문 선택",
      "검증 중·취소·이전 제출 건의 상태 변경 제한과 관리자 수동 검수",
    ],
    images: [
      {
        title: "버추얼런 메인",
        description: "마블 버추얼런 2026 서비스 첫 화면입니다.",
        src: "/projects/marvel-run-virtual/home.webp",
        width: 2048,
        height: 1143,
      },
      {
        title: "완주 SNS 인증 제출",
        description: "필수 해시태그 안내, 게시물 스크린샷 업로드와 링크 입력, 개인정보 수집·국외 이전 동의를 받는 제출 화면입니다.",
        src: "/projects/marvel-run-virtual/sns-verification.webp",
        width: 2048,
        height: 1141,
      },
      {
        title: "관리자 인증 검수",
        description: "제출 이미지, 자동 판독 결과, 상태 이력을 보고 관리자가 인증 상태를 변경하는 화면입니다.",
        src: "/projects/marvel-run-virtual/admin-review.webp",
        width: 2048,
        height: 1143,
      },
    ],
    links: {
      github: "",
      site: "https://marathontest2026.duckdns.org/virtual-run",
    },
  },
  {
    id: "ksnet-kyc",
    title: "KSNET KYC / 고객확인제도",
    period: "2026.03 (1개월)",
    category: "실무 · 선불지갑 고객확인 기능 개발",
    team: "프론트엔드 2명",
    contribution: "50%",
    role: "프론트엔드 개발. 단계형 인증 UI·API 연동·입력 검증, KSNET 웹서비스팀과 직접 이메일 협의",
    thumbnail: "/projects/ksnet-kyc/01-intro.webp",
    thumbnailShape: "portrait",
    summary:
      "프레임워크 없이 단계형 금융 고객확인 UI를 구현하고, 서버 진행 상태 기반 재진입과 외부 API 응답 불일치에 대응했습니다.",
    highlights: [
      "SMS 인증부터 신분증 인증까지 단계형 MPA 구현",
      "서버 진행 상태 기반 재진입과 입력값 복원",
      "API 명세와 실제 서버 검증 규격 불일치를 직접 협의해 해결",
    ],
    cardStack: ["Vanilla JavaScript", "HTML5", "CSS3", "fetch API", "sessionStorage"],
    stack: ["Vanilla JavaScript", "HTML5", "CSS3", "fetch API", "sessionStorage", "Vercel (테스트)", "GitHub"],
    overview:
      "선불지갑 서비스의 고객확인제도(KYC/CDD)를 단계별 HTML 페이지 기반 MPA 구조로 구현했습니다. SMS 인증부터 추가정보 입력, 1원 계좌 인증, 신분증 인증까지 UI와 단계 전환을 구현하고, KSNET 측 개발팀과 API 명세를 직접 협의했습니다. React·TypeScript 등 프레임워크는 사용하지 않았습니다.",
    contributions: [
      "별도 프레임워크·번들러 없이 HTML/CSS/JavaScript 기반 모바일 우선 UI",
      "약관 동의 및 SMS 본인확인 → 개인·추가정보 → 1원 계좌 인증 → 신분증 인증 → 완료",
      "거래코드와 단계 구분값 기반 공통 API 모듈",
      "서버 진행 상태 기반 재진입, 응답 필드 불일치·누락 대응, 기존 입력값 복원",
      "단계 간 데이터는 sessionStorage, 페이지별 임시값은 JavaScript 메모리로 관리",
      "완료 결과를 호스트 앱에 form POST로 전달, 주소 검색 팝업의 부모 창 콜백 처리",
      "국적·은행·통신사 선택 UI, 모바일 바텀시트, 한글 입력(IME) 대응, 주민등록번호 마스킹, 계좌번호 유효성 검사, 인증 타이머",
      "KSNET 웹서비스팀과 API 규격 및 오류 원인 이메일 협의",
    ],
    architecture: [
      "단계별 HTML MPA → 공통 KYC / Validation / CountdownTimer 유틸 → 공통 API 모듈 → 서버 프록시 → 외부 인증 API",
      "공통 KYC 유틸: 단계 저장·복원, 페이지 이동, 오류 모달, 팝업과 콜백",
      "공통 API 모듈: 거래코드별 API 요청을 하나로 관리. Validation: 입력 검증과 IME 대응",
      "운영 프록시와 인증 토큰·서명·키 처리는 백엔드 책임",
    ],
    cases: [
      {
        title: "서버 인증 상태 기반 재진입과 입력값 복원",
        problem:
          "인증 도중 이탈했다가 다시 들어올 때 이미 끝낸 단계와 남은 단계를 구분해야 했고, 외부 API 응답 필드가 서로 다르거나 빠지는 경우가 있었습니다.",
        solution: [
          "SMS 인증 응답의 진행 단계 값을 기준으로 정상 진행 / 재개 화면 / 이미 완료 상태를 분기",
          "서로 다른 응답 필드를 공통 형식으로 변환하고 이전 입력값을 복원",
        ],
        result: "서버가 알려준 인증 상태에 맞춰 재개 화면이나 완료 화면으로 이동합니다.",
        flow: [
          { label: "SMS 인증" },
          { label: "진행 상태 확인" },
          { label: "상태별 이동", detail: "신규: 정보 입력 / 중간 이탈: 인증 단계 복원 / 이미 완료: 완료 및 호스트 전달" },
        ],
      },
      {
        title: "API 명세와 서버 검증 규격 불일치 해결",
        problem: "문서에 적힌 입력값 규격과 테스트 서버의 실제 검증 규격이 달라 인증이 실패했습니다.",
        solution: [
          "Network 탭에서 요청·응답을 비교해 불일치 지점을 확인",
          "KSNET 웹서비스팀과 직접 협의해 입력 검증 로직을 수정",
          "응답 필드 불일치에 폴백 처리, 재진입 시 누락되는 값을 이전 단계 데이터로 복원, 빈 값 때문에 서버 파싱 오류가 나는 전송값 보정",
        ],
        result: "명세와 실제 서버 동작의 차이를 확인하고, 협의한 규격에 맞게 검증과 전송값을 수정했습니다.",
      },
      {
        title: "모바일 한글 입력과 페이지 이동 예외 처리",
        problem:
          "한글 조합 중에 실시간 정제·검증이 실행되어 입력이 깨졌고, 오류 모달이 뜨자마자 페이지가 이동해 내용을 읽을 수 없었습니다.",
        solution: [
          "composition 이벤트로 한글 조합 중에는 정제를 보류하고, 조합이 끝난 뒤 검증",
          "오류 모달의 확인 콜백에서 페이지를 이동하도록 순서를 바꾸고 공통 오류 모달 패턴으로 통일",
        ],
        result: "한글 조합 중에도 입력이 유지되고, 오류 안내를 확인한 뒤 페이지가 이동합니다.",
      },
    ],
    extras: [
      "계좌 인증 결과 코드와 오류 유형에 따른 모달·인라인 메시지 분기, 계좌 인증 타이머",
      "주민등록번호 실제 값과 마스킹 표시 값 분리 (beforeinput 활용)",
      "모바일 주소 팝업이 스스로 닫히지 못할 때 부모 창에 닫기를 위임하고, 복귀 시 상태 동기화. safe-area·100dvh 적용",
      "실소유자 조건에 따른 진행 차단 안내, 신분증 종류별 입력 필드와 제출 분기",
    ],
    images: [
      {
        title: "고객확인 시작",
        description: "준비물 안내와 약관 동의",
        src: "/projects/ksnet-kyc/01-intro.webp",
      },
      {
        title: "기본정보 입력",
        description: "이름·주민등록번호 마스킹·통신사 선택",
        src: "/projects/ksnet-kyc/02-basic-info.webp",
      },
      {
        title: "통신사 선택 바텀시트",
        description: "모바일에서 기본 select 대신 바텀시트로 선택",
        src: "/projects/ksnet-kyc/03-carrier-selection.webp",
      },
      {
        title: "1원 계좌 인증",
        description: "입금자명 숫자 확인과 인증 타이머",
        src: "/projects/ksnet-kyc/04-account-verification.webp",
      },
      {
        title: "인증 완료",
        description: "단계별 완료 상태 안내",
        src: "/projects/ksnet-kyc/05-complete.webp",
      },
    ],
    links: {
      github: "https://github.com/Heoeunjin/KSNET-CDD-Frontend-Deploy",
      site: "https://ksnet-cdd-frontend.vercel.app/",
    },
  },
];

