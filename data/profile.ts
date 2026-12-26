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
    "React와 Next.js로 운영 중인 서비스를 개발합니다. 응답 유실·세션 만료 같은 예외 상황에서도 데이터와 화면이 어긋나지 않게 만들고, 이미지 전송량과 중복 요청처럼 수치로 확인할 수 있는 낭비를 찾아 줄입니다.",
  /** About 상단 한 줄 소개 */
  aboutLead: "결제·환불·인증처럼 틀리면 안 되는 흐름을 예외 상황까지 따져 만듭니다.",
};

export interface WorkPrinciple {
  title: string;
  description: string;
  /** 근거. value가 있으면 큰 숫자 지표로, 없으면 목록으로 표시 */
  proofs: {
    value?: string;
    /** 숫자 옆에 작게 붙는 단위 (예: "%", "회") */
    unit?: string;
    label: string;
    /** 지표 아래 회색으로 적는 근거, 한 줄씩 */
    details?: string[];
    /** "자세히 보기" 링크 */
    href?: string;
  }[];
}

/** About 일하는 방식 */
export const workPrinciples: WorkPrinciple[] = [
  {
    title: "예외 상황부터 정리합니다",
    description:
      "응답 유실, 타임아웃, 세션 만료처럼 어긋나기 쉬운 순간을 먼저 정리하고, 그때도 데이터가 중복되거나 사용자가 막히지 않게 구현합니다.",
    proofs: [
      { label: "응답이 유실돼도 같은 요청 ID로 결과만 다시 조회해 중복 환불 방지" },
      { label: "토큰 갱신 실패와 재요청 실패를 나누고, 세션 만료 모달이 다시 열리는 레이스 컨디션 해결" },
    ],
  },
  {
    title: "고치기 전에 먼저 측정합니다",
    description: "Network 탭과 HAR로 문제를 먼저 확인하고, 개선 전후를 같은 기준으로 비교합니다.",
    proofs: [
      {
        value: "98",
        unit: "%",
        label: "배너 이미지 용량 감소",
        details: ["기기별 이미지 1장 로드 · 업로드 WebP 압축", "19.9MB → 352KB"],
        href: "/projects/kma-marathon-renewal#case-1",
      },
      {
        value: "14 → 1",
        unit: "회",
        label: "대회 이미지 API 중복 호출",
        details: ["참가신청 구간 · 공통 조회 훅으로 캐시 공유", "HAR 분석 기준"],
        href: "/projects/kma-marathon-renewal#case-2",
      },
    ],
  },
  {
    title: "운영 중 오류도 직접 고칩니다",
    description:
      "화면 설계와 개발 이후에도 운영 중 생긴 오류를 직접 재현해 원인을 찾습니다. 운영 정책과 API 계약은 고객사·백엔드와 직접 맞춥니다.",
    proofs: [
      { label: "메인·대회·관리자 UI/UX를 Figma로 설계하고 개발까지 담당" },
      { label: "SMS 장애 시 배포 없이 인증을 끌 수 있는 운영 정책을 백엔드와 함께 설계" },
    ],
  },
];

export const contactInfo = {
  email: "huhej0315@gmail.com",
  /** 화면 표시용 / tel: 링크용 */
  phone: "010-3364-9061",
  phoneHref: "tel:+821033649061",
  github: "https://github.com/Heoeunjin",
  /** 이력서 PDF. 주소는 영문, 내려받을 때 파일 이름은 한글로 저장된다 */
  resumeHref: "/resume.pdf",
  resumeFileName: "허은진_프론트엔드_이력서.pdf",
};

export interface Capability {
  title: string;
  description: string;
}

/** 홈 핵심 역량 카드 */
export const capabilities: Capability[] = [
  {
    title: "Frontend Architecture",
    description: "App Router 영역 분리, 공통 조회 훅으로 중복 호출 제거, 이미지 로드 최적화",
  },
  {
    title: "Authentication & Payment",
    description: "OTP 2단계 신청, 토큰 갱신·세션 만료 처리, KYC 인증, 결제와 중복 환불 방지",
  },
  {
    title: "Business Logic",
    description: "개인·단체 신청, 주문·환불 상태, 비동기 판독·검수 상태, 관리자 시스템",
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
      "전국마라톤협회 서비스 리뉴얼, MARVEL RUN 2026, MARVEL RUN VIRTUAL 2026 등 운영 중인 웹서비스의 사용자 화면 및 관리자 기능 개발",
      "Figma UI/UX 설계, 프론트엔드 구조 설계, API 연동과 상태 관리",
      "참가신청과 OTP 인증, Toss Payments 결제, 신청조회·수정, 관리자 전액·부분환불, AI 판독 결과 연동",
      "기기별 이미지 1장 로드·업로드 WebP 압축으로 배너 용량 약 98% 감소, 참가신청 구간 중복 API 호출 14회 → 1회",
      "고객사와 요구사항·운영 정책 협의, 백엔드와 API 요청/응답 및 오류 원인 확인",
      "운영 오류 재현·분석 및 프론트엔드 수정, 테스트·운영 환경에서 배포 전후 동작 검증",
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
  /** 사이트 버튼 문구 (기본: "사이트 바로가기") */
  siteLabel?: string;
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
  /** 결과 수치를 그래프로 보여줄 때 사용. 있으면 stats 대신 표시된다 */
  charts?: CaseChart[];
}

/** 전·후 비교 막대 그래프. 마지막 막대가 강조 표시된다 */
export interface BarChart {
  type: "bars";
  title: string;
  bars: { label: string; value: number; display: string }[];
  /** 강조 막대 옆 배지로 보여줄 변화량 (예: "약 98% 감소") */
  change?: string;
  note?: string;
}

/** 개선 전 → 개선 후 두 점을 화살표로 잇는 그래프 */
export interface SlopeChart {
  type: "slope";
  title: string;
  before: { label: string; value: number; display: string };
  after: { label: string; value: number; display: string };
  /** 화살표 옆 배지로 보여줄 변화량 (예: "약 93% 감소") */
  change?: string;
  note?: string;
}

export type CaseChart = BarChart | SlopeChart;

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
  /** 썸네일을 잘라 보여줄 때 기준 위치 (CSS object-position). 위쪽 앱 설치 배너 등을 피할 때 사용 */
  thumbnailFocus?: string;
  /** 카드 한 줄 소개. **…**로 감싼 부분은 화면에서 살짝 강조된다 */
  summary: string;
  /** 홈 대표 카드에 쓰는 짧은 소개. 없으면 summary를 쓴다 */
  cardSummary?: string;
  /** 카드 핵심 기여 2~3줄 */
  highlights: string[];
  /** 카드에 노출할 핵심 기술 4~6개 */
  cardStack: string[];
  /** 홈 한 줄 목록에 쓰는 짧은 설명. 없으면 첫 번째 하이라이트를 쓴다 */
  listSummary?: string;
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
    role: "프론트엔드 개발 · UI/UX 설계. 관리자 화면 개발과 API 연동 전담",
    iconSrc: "/projects/kma-marathon-renewal/icon.jpeg",
    thumbnail: "/projects/kma-marathon-renewal/home.webp",
    thumbnailShape: "standard",
    thumbnailFocus: "50% 15%",
    listSummary: "대회 이미지 API 중복 호출 14회 → 1회",
    cardSummary: "회원 14만 명 규모의 마라톤 참가신청 서비스 리뉴얼",
    summary:
      "**개인 회원 140,438명, 단체 회원 11,287개** 규모의 전국마라톤협회 서비스입니다. 프론트엔드 개발과 UI/UX 설계를 맡아 참가신청 흐름과 관리자 화면을 개선했습니다. (2026년 12월 기준)",
    highlights: [
      "Figma로 메인·대회·관리자 UI/UX 설계",
      "기기별 이미지 1장 로드와 업로드 WebP 압축으로 배너 용량 약 98% 감소",
      "참가신청 구간 대회 이미지 API 중복 호출 14회 → 1회",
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
      "협회 메인 사이트, 대회별 사이트, 개인·단체 참가신청과 관리자 시스템을 리뉴얼했습니다. 대회 등록 정보에 따라 대회별 페이지를 구성하고, 사용자 신청과 운영자 업무를 연결하는 화면을 개발했습니다.",
    contributions: [
      "Figma 기반 메인·대회·관리자 UI/UX 설계",
      "사용자·관리자 서비스 개발, 관리자 화면 개발 및 API 연동·상태관리 담당",
      "관리자 대회 등록 정보를 활용한 대회별 사이트 구성",
      "개인·단체 참가신청, 조회 및 수정, 휴대폰 OTP, 회원가입 및 비밀번호 재발급",
      "관리자 대회·참가자 관리, 통계 및 환불 통계, 게시판, 엑셀 입금 검증 결과 UI, 전체/대회별 알림 기능",
      "협회에서 전달한 운영 오류를 재현해 Network 요청/응답으로 원인을 확인(CORS·500·503 등)하고, 백엔드와 협의해 수정한 뒤 결과 공유",
    ],
    architecture: [
      "하나의 Next.js App Router에서 main / event / admin 라우팅과 레이아웃을 구분하고 공통 UI만 공유하는 구조 (팀 설계)",
      "Zustand로 사용자·관리자 인증 상태와 회원가입 단계를 관리하고, React Query로 대회·참가자 등 서버 데이터 조회와 캐싱, mutation 이후 캐시를 관리",
      "주요 API는 fetch 기반 공통 요청 래퍼로 관리하며 사용자·관리자 API를 분리",
      "401 응답은 로그아웃, 403 응답에서 갱신 가능 여부에 따라 토큰 갱신 후 원 요청을 1회 재시도. 토큰 발급·검증과 권한은 서버 책임",
      "동시 갱신 요청 큐, 사용자·관리자 별도 인증 스토어, 탭 간 로그아웃 동기화",
    ],
    cases: [
      {
        title: "기기별 이미지 1장 로드와 업로드 이미지 압축",
        problem:
          "대회 메인이 PC용·모바일용 이미지를 모두 렌더하고 CSS로만 숨기고 있어, 보이지 않는 기기의 이미지까지 내려받았습니다. 미리 받는(preload) 이미지와 실제로 그리는 이미지의 URL이 달라 브라우저 캐시도 쓰이지 않았고, 관리자는 수십 MB짜리 원본 배너를 그대로 올리고 있었습니다.",
        solution: [
          "현재 기기 이미지 1장만 preload·렌더하고, 두 곳이 같은 기기 판별 로직을 쓰게 해 URL을 일치시킴 (breakpoint 768px로 통일)",
          "기기가 확정되기 전에는 스폰서 이미지 요청을 보내지 않도록 조회 조건 추가",
          "관리자 업로드 시 브라우저에서 이미지 종류별 프리셋(2880 · 1920 · 1600 · 1000px)으로 리사이즈한 뒤 WebP로 변환",
          "SVG·GIF는 원본 유지, 투명도 보존, 압축 후 더 커지면 원본 사용. 기존 에디터 압축의 투명 PNG 검은 배경·GIF 정지 등 버그 4가지도 함께 수정",
        ],
        result:
          "PC와 모바일 Network 탭에서 기기별 이미지 요청이 1장만 나가는 것을 확인했고, 19.9MB 배너가 352KB WebP로 약 98% 줄었습니다. 팀의 CDN 적용과 함께 12월 예상 AWS 비용이 전월 대비 약 46% 감소했습니다.",
        flow: [
          { label: "기기 판별", detail: "768px 기준" },
          { label: "이미지 1장 preload · 렌더", detail: "같은 URL로 캐시 재사용" },
          { label: "업로드 리사이즈 · WebP", detail: "이미지 종류별 프리셋" },
        ],
        charts: [
          {
            type: "bars",
            title: "배너 이미지 용량",
            change: "약 98% 감소",
            bars: [
              { label: "원본 JPG", value: 19900, display: "19.9MB" },
              { label: "WebP 압축 후", value: 352, display: "352KB" },
            ],
          },
          {
            type: "bars",
            title: "AWS 비용 (전월 대비)",
            change: "약 46% 감소",
            bars: [
              { label: "전월", value: 100, display: "100%" },
              { label: "12월 예상", value: 54, display: "54%" },
            ],
            note: "팀의 CDN 적용 포함, 2026.12.16 예상치 기준",
          },
        ],
      },
      {
        title: "참가신청 구간 API 중복 호출 제거",
        problem:
          "HAR로 분석해 보니 메인에서 개인 신청 폼까지 가는 동안 GET 요청이 45회 발생했고, 그중 대회 이미지 API만 14번 중복 호출됐습니다. 레이아웃·헤더·결제 정보 영역이 같은 API를 각자 요청했고, 대회 페이지에서 쓰지 않는 메인용 방문자 수도 호출하고 있었습니다.",
        solution: [
          "React Query 공통 조회 훅을 만들고 queryKey를 통일해, 한 번 불러온 결과를 여러 컴포넌트가 함께 사용",
          "마감·결제 정보가 늦게 반영되지 않도록 신청 구간의 staleTime은 30초로 짧게 설정",
          "방문자 수 컴포넌트를 메인용과 대회용으로 분리",
        ],
        result:
          "신청 구간에서 대회 상세·이미지 API가 각 1회만 호출되고, 대회 페이지에서는 방문자 수 API가 호출되지 않는 것을 Network 탭에서 확인했습니다.",
        flow: [
          { label: "화면별 개별 요청", detail: "레이아웃 · 헤더 · 결제 정보" },
          { label: "공통 조회 훅", detail: "queryKey 통일" },
          { label: "캐시 공유", detail: "신청 구간 staleTime 30초" },
          { label: "API 1회 호출" },
        ],
        charts: [
          {
            type: "slope",
            title: "대회 이미지 API 호출",
            change: "약 93% 감소",
            before: { label: "개선 전", value: 14, display: "14회" },
            after: { label: "개선 후", value: 1, display: "1회" },
            note: "개선 전 기준: 전체 GET 요청 45회 중 이 API가 14회 (메인 → 개인 신청 폼, HAR 분석)",
          },
        ],
      },
      {
        title: "OTP 2단계 신청과 SMS 인증 on/off 정책",
        problem:
          "신청이 본인 확인 없이 제출 즉시 DB에 저장되는 한 단계 구조였습니다. 휴대폰 OTP 인증을 넣으면 SMS 서비스 장애나 발송 한도에 걸렸을 때 신청 자체가 막힐 수 있어, 인증을 켜고 끌 수단도 함께 필요했습니다.",
        solution: [
          "신청 데이터를 서버에 임시 저장하고 발급받은 토큰으로 OTP 인증을 마쳐야 최종 저장되는 2단계 흐름을 개인·단체 신청에 모두 적용",
          "공통 OTP 모달 구현: 3분 타이머, 재발급, 너무 이른 재발급 요청 안내",
          "신청 응답의 진행 단계 값(임시 저장 / 저장 완료)에 따라 OTP 단계를 거칠지, 바로 완료할지 분기",
          "관리자 화면에 대회별 인증 토글과 전체 인증을 한 번에 끄는 스위치 추가",
        ],
        result:
          "본인 인증을 거친 신청만 저장되고, SMS에 장애가 나도 관리자가 설정만 바꾸면 코드 배포 없이 신청을 계속 받을 수 있습니다.",
        flow: [
          { label: "신청 제출" },
          { label: "서버 임시 저장", detail: "인증용 토큰 발급" },
          { label: "OTP 인증", detail: "3분 타이머 · 재발급" },
          { label: "최종 저장", detail: "인증 off 대회는 바로 완료" },
        ],
      },
    ],
    extras: [
      "엑셀 다운로드·에디터 이미지 업로드 같은 파일 요청도 요청 전에 토큰 만료를 확인해 미리 갱신하도록 공통 처리",
      "약관 수정 시 기존 약관 id가 빠져 신청자 동의 내역이 끊기던 문제를 요청·저장·변환 단계에서 id를 유지하고 백엔드와 id 기준 upsert로 맞춰 해결",
      "현금영수증 발급을 다운로드 시점의 묶음(배치) 단위 완료·되돌리기 방식으로 개편해 외부 양식 변경 영향 제거. 환불 엑셀 업로드는 매칭 확인 → 적용 2단계로 구성",
      "관리자 대회 선택 드롭다운 4곳을 서버 검색(debounce)·무한 스크롤 공통 훅으로 통일하고 레거시 조회 API 제거",
      "대회 이미지 로컬 캐시에 15분 TTL 적용, 종목 저장 후 관련 쿼리 무효화. 서버 응답 문제는 확인 후 백엔드 이슈로 분리",
      "단체 수정 시 전송에서 제외된 신청 소유자를 고려해 서버 검증 오류 인덱스를 화면 참가자 번호로 매핑",
      "종목 이름을 바꾸면 삭제로 처리되던 문제를 기존 종목 ID를 우선 참조해 수정으로 전송하도록 개선",
      "사용자·관리자 별도 인증 스토어와 탭 간 로그아웃 분리, 새로고침 시 인증 상태 초기화 문제 대응",
      "리치텍스트 렌더링 전 HTML 정제(DOMPurify), 공통 에러 토스트와 중복 메시지 억제",
    ],
    images: [
      {
        title: "관리자 대시보드",
        description: "문의·접수 대회·현금영수증 대기 현황과 방문자 추이를 한 화면에서 확인하는 관리자 첫 화면입니다.",
        src: "/projects/kma-marathon-renewal/admin-dashboard.webp",
        width: 2048,
        height: 1142,
      },
      {
        title: "협회 메인 화면",
        description: "리뉴얼한 협회 메인 사이트 첫 화면과 주요 대회 일정 영역입니다.",
        src: "/projects/kma-marathon-renewal/home.webp",
        width: 2000,
        height: 1498,
      },
      {
        title: "대회별 사이트",
        description: "관리자에 등록한 대회 정보로 구성되는 대회별 사이트 예시입니다.",
        src: "/projects/kma-marathon-renewal/event-site.webp",
        width: 2000,
        height: 1117,
      },
    ],
    links: {
      github: "",
      site: "https://mara1080.com/",
    },
  },
  {
    id: "marvel-run",
    title: "MARVEL RUN 2026",
    period: "2026.09 ~ 2026.10",
    category: "실무 · 오프라인 러닝 행사 신규 구축",
    team: "프론트엔드 2명",
    contribution: "50%",
    role: "프론트엔드 개발. 참가신청·결제·신청조회 UI 및 관리자 인증 연동, 모바일 UX·접수 오픈 시각 제어",
    thumbnail: "/projects/marvel-run/home.webp",
    summary:
      "**약 3,600명**이 신청한 마블 오프라인 러닝 이벤트의 참가신청·결제·환불 시스템을 구축했습니다.",
    highlights: [
      "Toss Payments V2 비회원 결제 흐름 설계와 주문 상태 유지",
      "관리자 전액·부분환불의 중복 환불 방지 (같은 요청 ID 재조회)",
      "관리자 세션 만료 처리의 레이스 컨디션 해결",
    ],
    cardStack: ["Next.js", "React", "TypeScript", "Toss Payments", "TanStack Query", "Zustand"],
    listSummary: "관리자 전액·부분환불의 중복 환불 방지",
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
      "대회 안내, 기념품, 개인·단체 참가신청, 온라인 결제, 신청조회, 커뮤니티 및 관리자 운영을 지원하는 공식 웹사이트를 신규 구축했습니다.",
    contributions: [
      "개인·단체 단계형 신청 폼, 필수 약관, 보호자 동의, 단체장 제한, 단체명·계정 중복 검사, 신청 옵션 조회 오류 안내",
      "서버 주문정보로 Toss Payments 비회원 결제 연동, 결제 없이 신청만 제출·결제 실패·취소·재결제 분기",
      "신청조회·수정·환불·재결제 기능, 외부결제 주문의 온라인 처리 제한",
      "데스크톱 결제 모달과 모바일 별도 결제 페이지, 가상 키보드 대응, 단체 테이블의 반응형 카드 전환",
      "사전 안내 페이지와 본 사이트 전환, 지정 시각 접수 UI 자동 오픈",
      "관리자 전액·부분환불과 종목·기념품 변경, 결제 로그·환불 증빙 확인 화면",
      "관리자 401 토큰 갱신 실패와 세션 만료 안내 중복 방지",
      "테스트 서버에서 배포 전 검증, 후속 행사 사이트 운영 문서 작성",
    ],
    architecture: [
      "Next.js App Router 정적 빌드(output: export). 사전 안내 / 메인 / 버추얼런 / 관리자 영역과 레이아웃을 분리하고, 정적 빌드 결과물을 Docker·Nginx로 제공하는 팀 환경",
      "공개 영역: fetch 공통 요청 함수와 서비스 모듈, 로컬 훅·상태, sessionStorage, Context",
      "관리자 영역: 관리자 전용 요청 함수, React Query 서버 데이터 캐싱, Zustand 관리자 인증 상태. 공개·관리자 API 분리",
      "공통 컴포넌트(PaymentWidget, SheetModal, KeyboardInset 등)와 공통 훅(useRegistrationOptions, useRegistrationOpen 등)",
    ],
    cases: [
      {
        title: "전액·부분환불의 중복 환불 방지",
        problem:
          "대회 운영 중 관리자가 환불과 종목·기념품 변경을 직접 처리할 수 없어, 운영 중에 긴급 기능으로 추가했습니다. 돈이 오가는 기능이라, 응답이 유실되거나 타임아웃이 나도 같은 건이 두 번 환불되거나 처리 상태를 잘못 판단하면 안 됐습니다.",
        solution: [
          "환불 금액은 프론트에서 보내지 않고 서버가 계산하도록 해 금액 위변조 여지 제거",
          "응답 유실·타임아웃(502/504)이 나면 새 요청을 보내지 않고 같은 요청 ID로 결과만 다시 조회 (멱등성)",
          "HTTP 성공, 배치 완료, 항목별 성공을 서로 다른 상태로 다뤄, 배치가 끝난 뒤에도 남은 실패·차단 건을 표시",
          "결제 처리 로그와 외부 환불 증빙을 확인하는 화면 추가",
        ],
        result: "관리자가 개발자 개입 없이 전액·부분환불을 직접 처리할 수 있게 되었습니다.",
        flow: [
          { label: "환불 요청", detail: "요청 ID 포함, 금액은 서버 계산" },
          { label: "응답 유실 · 타임아웃" },
          { label: "같은 요청 ID로 결과 재조회", detail: "새 환불 요청을 보내지 않음" },
          { label: "항목별 결과 확인", detail: "실패 · 차단 건 표시" },
        ],
      },
      {
        title: "Toss Payments V2 결제 연동과 주문 상태 유지",
        problem:
          "참가신청에 온라인 결제가 없어, 신청과 동시에 결제가 끝나는 흐름을 프론트에서 처음부터 설계해야 했습니다. 모바일은 별도 결제 페이지, 데스크톱은 시트 모달을 사용해 페이지가 바뀌어도 주문정보를 이어받아야 했고, 결제를 취소하거나 실패한 뒤에도 주문을 새로 만들지 않아야 했습니다.",
        solution: [
          "신청 API(결제 대기 주문 생성) → V2 결제 위젯 → 성공 리다이렉트 → 백엔드 승인 순서로 흐름 설계",
          "Secret Key는 백엔드에만 두고 프론트는 Client Key만 사용. API 계층과 결제 매핑·세션 처리를 분리",
          "sessionStorage로 결제 대기 정보를 전달하고, 같은 신청 흐름에서 이미 만든 주문 응답을 재사용",
          "승인이 실패하면 신청조회로 안내해 사용자가 재결제로 복구할 수 있게 처리",
        ],
        result:
          "취소·실패 뒤에도 주문을 새로 만들지 않고 재결제로 이어지며, 같은 결제 구조를 이후 버추얼런 티켓 결제에서 회귀 없이 재사용했습니다.",
        flow: [
          { label: "신청", detail: "결제 대기 주문 생성" },
          { label: "V2 결제 위젯", detail: "대기 정보 sessionStorage 보관" },
          { label: "성공 리다이렉트" },
          { label: "백엔드 승인", detail: "실패 시 신청조회로 안내" },
        ],
      },
      {
        title: "관리자 세션 만료 처리 안정화",
        problem:
          "관리자 API가 401을 받으면, 토큰 갱신에 성공한 뒤 재요청이 실패해도 무조건 로그인 만료로 처리되었습니다. 만료 모달과 로그인 유도 오버레이가 겹쳐 「다시 로그인」을 여러 번 눌러야 했습니다.",
        solution: [
          "'갱신 실패'와 '갱신 후 재요청 실패'를 분리해, 갱신 자체가 실패한 경우에만 만료로 처리",
          "리프레시 토큰이 없으면 갱신 요청 없이 바로 만료로 처리하고, 응답에 토큰이 있을 때만 저장값 변경",
          "남아 있던 요청들의 401이 모달을 다시 여는 레이스 컨디션 차단. 만료 잠금은 로그인 페이지에 들어간 뒤에만 해제",
        ],
        result: "「다시 로그인」을 한 번 누르면 바로 로그인 화면으로 넘어가는 것을 세션 만료 재현 화면에서 확인했습니다.",
        flow: [
          { label: "401 응답" },
          { label: "토큰 갱신", detail: "리프레시 토큰이 없으면 바로 만료" },
          { label: "결과 분기", detail: "갱신 성공: 원 요청 재시도 / 갱신 실패: 만료 잠금" },
          { label: "로그인 페이지 진입", detail: "잠금 해제, 남은 401은 무시" },
        ],
      },
    ],
    extras: [
      "보호자·단체장 동의 정책: 만 14세 미만은 보호자 정보 필수, 성인은 하나라도 입력하면 나머지와 동의까지 필수, 단체는 만 14세 미만 참가자가 있을 때 단체장 동의로 대체. 개인·단체·관리자 화면에 같은 기준 적용",
      "대회별 팝업 공지: 하드코딩 팝업을 관리자 CRUD로 전환하고 PC·모바일 필터, 오늘 하루 안 보기, 닫으면 다음 팝업이 뜨는 큐 구현. 한 컴포넌트를 두 사이트 테마로 재사용해 배포 없이 팝업 변경",
      "사이트 공개와 참가신청 시작 시각 분리: 공개 모드와 접수 모드(종료 / 즉시 / 지정 시각)를 나누고 타이머로 지정 시각에 접수 UI 자동 전환",
      "iOS Safari 가상 키보드 대응: VisualViewport 높이·offset으로 입력 영역 위치를 보정하고, 결제 모달을 위젯·약관 영역과 하단 결제 버튼 영역으로 분리",
      "서버가 알려주는 신청 상태·정책에 따라 수정·환불·재결제 버튼을 분기. 외부결제 주문은 온라인 처리 제한",
      "브라우저 자동재생 정책에 맞춰 배경음악은 사용자 동작 이후 재생하고, 관리자 영역과 모달 상태에 따라 플레이어 제어",
      "테스트 서버에서 배포 전 동작을 검증하고 운영 문서 작성을 담당",
    ],
    images: [
      {
        title: "공식 웹사이트 메인",
        description: "대회 소개와 접수 상태, 참가신청 버튼이 보이는 첫 화면입니다.",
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
      site: "https://marvelrunkorea2026.com",
    },
  },
  {
    id: "marvel-run-virtual",
    title: "MARVEL RUN VIRTUAL 2026",
    period: "2026.11 ~ 현재",
    category: "실무 · 러닝 기록·SNS 인증 서비스",
    team: "프론트엔드 2명",
    contribution: "50%",
    role: "프론트엔드 개발. 참가자 인증·완주증·티켓 결제 UI 및 관리자 검수 UI, 서버 판독 API 연동, 요구사항 협의",
    thumbnail: "/projects/marvel-run-virtual/home.webp",
    summary:
      "러닝 기록·SNS 인증 이미지 제출과 AI 판독·관리자 검수, 디지털 완주증 발급, 티켓 결제를 지원하는 버추얼런 서비스를 개발했습니다.",
    highlights: [
      "길게는 약 21분 걸리는 비동기 판독 상태 표시와 백오프 폴링",
      "Canvas로 디지털 완주증 생성",
      "티켓 결제와 단품 → 패키지 업그레이드",
    ],
    cardStack: ["Next.js", "React", "TypeScript", "TanStack Query", "Zustand", "REST API"],
    listSummary: "AI 판독부터 관리자 검수까지 완주 인증 흐름 구현",
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "REST API / fetch",
      "Context API",
      "sessionStorage",
      "TanStack React Query (관리자)",
      "Zustand (관리자)",
      "Toss Payments",
      "Canvas API",
      "이미지 업로드",
      "Gemini 기반 서버 AI 판독 연동",
    ],
    overview:
      "참가자가 러닝 기록이나 SNS 인증 이미지를 제출하고 인증 결과를 확인하는 서비스입니다. 서버의 AI 자동 판독 결과를 연동해 관리자 수동 검수와 연결하고, 디지털 완주증과 티켓 결제를 구현했습니다. 기존 마블런과 저장소를 공유하며 버추얼런 전용 영역을 분리했습니다.",
    contributions: [
      "완주 인증: 러닝 기록 스크린샷, 운동 날짜·기록 측정 기기 등 입력, 승인 이후 완주증 관련 UI",
      "키트 SNS 인증: 기념품 인증 이미지와 필수 해시태그 등 검수 조건에 맞춘 제출 UI",
      "완주 SNS 인증: 5km 이상 러닝 기록과 필수 해시태그 기준 안내, 게시물 이미지·링크 제출, 완주 승인 선행 조건",
      "이미지 업로드, 개인정보 수집 및 자동 판독을 위한 국외 이전 동의 UI, 인증 결과와 반려 사유 표시",
      "관리자 제출 이미지·판독 결과·상태 변경·검수 이력 UI, 자동 판독 실패 시 수동 검수 흐름",
      "다중 주문, 구매자와 실제 참가자 데이터 구분, 취소 주문의 인증 제한, 차수별 인증 기간 표시",
      "반려 이후 재제출, 검증 중·취소·이전 제출 건의 상태 변경 제한",
      "Canvas 디지털 완주증 생성, 티켓 결제와 단품 → 패키지 업그레이드",
      "고객사·기획·백엔드와 차수, 인증 기간, 필수 해시태그, 완주증 표시 데이터, 배번호 정책 협의",
    ],
    architecture: [
      "마블런과 같은 Next.js 저장소에서 버추얼런 전용 영역을 분리",
      "참가자 화면은 fetch 기반 REST API, Context API, sessionStorage로 상태를 관리",
      "관리자 검수 화면은 React Query로 서버 데이터를 캐싱하고 Zustand로 관리자 인증 상태를 관리",
    ],
    cases: [
      {
        title: "비동기 판독 상태를 반영한 완주 인증 제출·검수",
        problem:
          "완주 인증이 실제 판독 없이 제출 즉시 승인되는 임시 구조였습니다. 실제 서버 자동 판독은 결과가 나올 때까지 몇 초에서 약 21분까지 걸려, 기다리는 동안의 상태를 참가자와 관리자 화면에 정확히 보여 줘야 했습니다.",
        solution: [
          "판독 상태(대기 / 검수 필요 / 승인 / 반려 / 취소)를 화면 상태로 매핑하고, 취소 건은 사용자에게 미제출로 표시",
          "첨부 업로드와 인증 제출을 두 단계로 분리",
          "대기 상태에서는 2초부터 13초까지 간격을 늘려 가며 자동으로 다시 조회 (백오프 폴링)",
          "관리자 인증 목록, 상세 드로어, 대회별 인증 설정(해시태그 · 최소 거리 · 자동 판독 사용 여부) 화면 구현",
        ],
        result:
          "제출 즉시 승인되던 임시 흐름을 실제 판독·검수 흐름으로 바꿨습니다. 자동 판독으로 결론이 나지 않은 건은 같은 제출 건을 관리자가 수동으로 검수합니다.",
        flow: [
          { label: "첨부 업로드" },
          { label: "인증 제출" },
          { label: "판독 대기", detail: "2초 → 13초 백오프 폴링" },
          { label: "결과 반영", detail: "승인 · 반려 / 검수 필요: 관리자 수동 검수" },
        ],
      },
      {
        title: "Canvas로 디지털 완주증 생성",
        problem: "완주가 승인돼도 완주증을 받을 방법이 없었고, 서버에 이미지 생성 API가 없어 브라우저에서 만들어야 했습니다.",
        solution: [
          "Canvas로 테마별 시안 위에 이름·배번·거리·기록을 그려 PNG로 생성",
          "Pretendard 웹폰트가 로드됐는지 확인한 뒤 그려 글꼴 깨짐 방지",
          "긴 이름은 텍스트 너비를 측정(measureText)해 칸 안에 들어갈 때까지 글자 크기 축소",
          "배번이나 기록이 없으면 발급을 막고 안내",
        ],
        result: "별도 서버 이미지 생성 없이, 완주 승인 직후 참가자가 완주증을 미리 보고 저장할 수 있게 되었습니다.",
        flow: [
          { label: "완주 승인" },
          { label: "웹폰트 로드 확인" },
          { label: "Canvas 렌더", detail: "테마 시안 + 이름 · 기록" },
          { label: "PNG 미리보기 · 저장" },
        ],
      },
      {
        title: "티켓 결제와 단품 → 패키지 업그레이드",
        problem:
          "버추얼런 티켓 구매와 마이페이지가 실제 결제 없이 브라우저에만 저장되는 상태였습니다. 실제 결제와 API를 붙이되, 같은 저장소의 마블런 신청 흐름에는 영향을 주지 않아야 했습니다.",
        solution: [
          "마블런 결제 위젯과 승인 패턴을 재사용해 티켓 결제 연결",
          "참가자 토큰 로그인과 토큰 만료 시 재발급 처리",
          "단품을 패키지로 올리는 업그레이드 기능: 차액 결제, 대기 중인 업그레이드를 이어서 결제하거나 취소, 업그레이드 대기 중 신청 정보 수정 잠금",
        ],
        result: "마블런 신청 흐름에 회귀 없이 버추얼런 티켓 결제를 출시했습니다.",
        flow: [
          { label: "단품 티켓 보유" },
          { label: "업그레이드 주문", detail: "대기 중이면 이어서 결제 · 취소" },
          { label: "차액 결제", detail: "대기 중 신청 정보 수정 잠금" },
          { label: "패키지 반영" },
        ],
      },
    ],
    extras: [
      "회차별 인증 기간 자동 제어: KST 기준으로 진행 중·기간 전·종료와 다음 회차를 계산하고, 다음 시작·종료 시각에 맞춰 다시 조회해 새로고침 없이 버튼·안내 문구 전환. 기간 밖에서는 안내 모달 표시",
      "외부 판매처 티켓 구매자 일괄 등록: 엑셀 미리보기 → 상품·종목·사이즈 매핑 → 등록 2단계, 등록·건너뜀 건수와 행별 오류 표시. 생년월일이 없는 계정 전용 로그인과 로그인 유형 선택 화면",
      "반려 사유 표시와 재제출 모드 전환, 완주 인증 승인 전 완주 SNS 제출 제한과 선행 조건 안내",
      "다중 주문 선택과 구매자·참가자 데이터 분리, 인증 종류를 URL 쿼리와 동기화해 뒤로가기 복원",
      "보유 티켓을 차수별로 묶어 인증 가능 기간과 상태를 보여주는 아코디언 UI",
    ],
    images: [
      {
        title: "버추얼런 메인",
        description: "행사 안내와 참가신청으로 이어지는 첫 화면입니다.",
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
      {
        title: "디지털 완주증 발급",
        description: "완주 승인 후 테마 시안 위에 이름·거리·페이스·기록을 그려, 미리 보고 이미지로 저장하는 완주증 화면입니다.",
        src: "/projects/marvel-run-virtual/certificate.webp",
        width: 2048,
        height: 1143,
      },
    ],
    links: {
      github: "",
      site: "https://marvelrunkorea2026.com/virtual-run",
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
      "프레임워크 없이 단계형 금융 고객확인 UI를 구현하고, 서버 진행 상태에 따른 재진입과 외부 API 응답 불일치에 대응했습니다.",
    highlights: [
      "SMS 인증부터 신분증 인증까지 단계형 MPA 구현",
      "서버 진행 상태에 따른 재진입과 입력값 복원",
      "API 명세와 실제 서버 검증 규격 불일치를 직접 협의해 해결",
    ],
    cardStack: ["Vanilla JavaScript", "HTML5", "CSS3", "fetch API", "sessionStorage"],
    listSummary: "SMS부터 신분증 인증까지 단계형 금융 인증 화면 구현",
    stack: ["Vanilla JavaScript", "HTML5", "CSS3", "fetch API", "sessionStorage", "Vercel (테스트)", "GitHub"],
    overview:
      "선불지갑 서비스의 고객확인제도(KYC/CDD)를 단계별 HTML 페이지로 나눈 MPA 구조로 구현했습니다. SMS 인증부터 추가정보 입력, 1원 계좌 인증, 신분증 인증까지 UI와 단계 전환을 구현하고, KSNET 웹서비스팀과 API 명세를 직접 협의했습니다.",
    contributions: [
      "별도 프레임워크·번들러 없이 HTML/CSS/JavaScript로 만든 모바일 우선 UI",
      "약관 동의 및 SMS 본인확인 → 개인·추가정보 → 1원 계좌 인증 → 신분증 인증 → 완료",
      "거래코드와 단계 구분값으로 요청을 나누는 공통 API 모듈",
      "서버 진행 상태에 따른 재진입, 응답 필드 불일치·누락 대응, 기존 입력값 복원",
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
        title: "서버 인증 상태에 따른 재진입과 입력값 복원",
        problem:
          "인증 도중 이탈했다가 다시 들어올 때 이미 끝낸 단계와 남은 단계를 구분해야 했고, 외부 API 응답 필드가 서로 다르거나 빠지는 경우가 있었습니다.",
        solution: [
          "SMS 인증 응답의 진행 단계 값을 기준으로 정상 진행 / 재개 화면 / 이미 완료 상태를 분기",
          "서로 다른 응답 필드를 공통 형식으로 변환하고 이전 입력값을 복원",
        ],
        result: "서버가 알려준 인증 상태에 맞춰 재개 화면이나 완료 화면으로 이동하게 했습니다.",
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
        result: "협의한 규격에 맞게 검증과 전송값을 수정한 뒤, 테스트 서버에서 인증이 정상 통과했습니다.",
      },
      {
        title: "모바일 한글 입력과 페이지 이동 예외 처리",
        problem:
          "한글 조합 중에 실시간 정제·검증이 실행되어 입력이 깨졌고, 오류 모달이 뜨자마자 페이지가 이동해 내용을 읽을 수 없었습니다.",
        solution: [
          "composition 이벤트로 한글 조합 중에는 정제를 보류하고, 조합이 끝난 뒤 검증",
          "오류 모달의 확인 콜백에서 페이지를 이동하도록 순서를 바꾸고 공통 오류 모달 패턴으로 통일",
        ],
        result: "한글 조합 중에도 입력이 유지되고, 오류 안내를 확인한 뒤 페이지가 이동하게 했습니다.",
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
      siteLabel: "테스트 사이트 바로가기",
    },
  },
];

