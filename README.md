# 허은진 · Frontend Developer Portfolio

**🔗 사이트: [heoeunjin-front-portfolio.vercel.app](https://heoeunjin-front-portfolio.vercel.app)**

[![포트폴리오 미리보기](https://heoeunjin-front-portfolio.vercel.app/opengraph-image)](https://heoeunjin-front-portfolio.vercel.app)

실제 운영 서비스를 개발하며 겪은 문제와 해결 과정을 정리한 프론트엔드 개발자 포트폴리오 웹사이트입니다.
프로젝트마다 맡은 역할과 기여도, 화면, 주요 기여, 구조, 문제 해결 사례(문제 · 구현 · 결과)를 한 페이지에서 볼 수 있게 구성했습니다.

## 페이지 구성

| 경로 | 내용 |
| --- | --- |
| `/` | 소개, 핵심 역량, 대표 프로젝트 |
| `/about` | 개발자 소개, 일하는 방식, 이력서 링크 |
| `/projects` | 프로젝트 목록 |
| `/projects/[id]` | 프로젝트 상세: 개요 · 화면 · 주요 기여 · 구조 · 문제 해결 사례 · 추가 작업 · 기술 스택 |
| `/skills` | 분류별 주력 기술과 실무에서의 쓰임 |
| `/experience` | 경력 |
| `/contact` | 연락처, 이력서 링크 |

## 수록 프로젝트

| 프로젝트 | 기간 | 내용 |
| --- | --- | --- |
| 전국마라톤협회(KMA) 서비스 리뉴얼 | 2025.09 ~ 현재 | 대회 안내, 개인·단체 참가신청, 대회별 사이트, 관리자 운영 시스템 리뉴얼 |
| MARVEL RUN 2026 | 2026.09 ~ 2026.10 | 참가신청, 토스페이먼츠 비회원 결제, 신청조회, 관리자 환불 |
| MARVEL RUN VIRTUAL 2026 | 2026.11 ~ 현재 | 러닝 기록·SNS 인증 제출과 AI 판독·관리자 검수, 디지털 완주증, 티켓 결제 |
| KSNET KYC / 고객확인제도 | 2026.03 (1개월) | 프레임워크 없이 구현한 단계형 금융 고객확인 UI |

## 주요 기능

- **프로젝트 상세**: 역할·기여도, 화면, 주요 기여, 구조, 문제 해결 사례(문제 · 구현 · 결과)를 한 페이지에 정리하고, 사례마다 단계 흐름과 수치 그래프를 붙였습니다.
- **링크 공유 미리보기**: 사이트와 프로젝트마다 공유 이미지를 빌드 때 만들어, 메신저·SNS에 링크를 붙이면 프로젝트별 카드가 보입니다. `sitemap.xml`, `robots.txt`도 함께 생성합니다.
- **방문 통계**: Vercel Web Analytics와 Speed Insights로 방문 흐름과 실사용자 기준 성능을 확인합니다.
- **접근성**: 키보드 포커스 표시, 움직임 줄이기 설정 존중, 글씨 대비 기준(4.5:1), 모바일 메뉴의 Esc 닫기와 포커스 복귀를 적용하고 Lighthouse로 점검했습니다.

## 기술 스택

- **Framework**: Next.js 16 (App Router, 정적 생성), React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Font**: Outfit, Noto Sans KR (`next/font`)
- **Image**: `next/image`, WebP, `next/og`(공유 이미지 생성)
- **Analytics**: Vercel Web Analytics, Speed Insights
- **Deploy**: Vercel
- **Package manager**: pnpm

## 폴더 구조

```text
app/                    페이지 (App Router)
  projects/[id]/        프로젝트 상세 (generateStaticParams로 정적 생성)
components/
  common/               공통 섹션·헤더
  layout/               Header, Footer, 레이아웃
  features/projects/    프로젝트 카드, 화면 이미지, 링크 버튼
  motion/               스크롤 등장 효과
lib/                    사이트 주소·메타데이터, 공유 이미지 공통 설정
data/profile.ts         사이트 전체 콘텐츠 데이터
public/projects/        프로젝트별 화면 이미지
```

## 실행 방법

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # 정적 페이지 생성
pnpm lint
```

## 콘텐츠 수정

모든 텍스트와 프로젝트 정보는 `data/profile.ts` 한 곳에서 관리합니다.

- **프로젝트 추가**: `projects` 배열에 항목을 추가하면 목록 카드와 상세 페이지가 함께 만들어집니다.
- **문제 해결 사례**: `cases`에 문제 · 구현 · 결과를 적고, 필요하면 `flow`(단계)와 `stats`(수치 카드)를 붙입니다.
- **화면 이미지**: `public/projects/<프로젝트 id>/`에 WebP로 넣고 `images`에 `width`, `height`와 함께 등록합니다.
- **링크 버튼**: `links.github`, `links.site`에 주소를 넣으면 버튼이 보이고, 비워 두면 숨겨집니다.
- **문구 강조**: 프로젝트 소개에서 `**…**`로 감싼 부분은 화면에서 살짝 진하게 보이고, 공유 미리보기 설명에서는 기호가 빠집니다.
- **이력서 링크**: `contactInfo.resumeHref`를 바꾸면 About·Contact 버튼이 함께 바뀝니다.

### 작성 기준

- 측정하거나 확인한 수치만 적습니다.
- 회사 내부 API 경로, 함수명, 이슈 번호는 적지 않고 개념 위주로 씁니다.
- 실무 화면은 공개해도 되는 테스트 데이터나 개인정보를 가린 이미지만 사용합니다.
