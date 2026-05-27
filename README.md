# ⚡ DevFlow Studio

> **AI 네이티브 개발자 허브** — AGENTS.md, DESIGN.md, 그리고 SKILL 파일을 활용한 바이브 코딩(Vibe Coding)으로 구축된 웹사이트 모음입니다.

[![Vibe Coded](https://img.shields.io/badge/Vibe%20Coded-AI%20Native-7C3AED?style=flat-square)](./AGENTS.md)
[![Design System](https://img.shields.io/badge/Design-DESIGN.md-06B6D4?style=flat-square)](./DESIGN.md)
[![Skills](https://img.shields.io/badge/Skills-3%20SKILL%20Files-10B981?style=flat-square)](./skills/)
[![License](https://img.shields.io/badge/License-MIT-A78BFA?style=flat-square)](#)

---

## 🌐 제공하는 사이트

| 사이트 | 경로 | 설명 |
|------|------|-------------|
| **메인** | `index.html` | 랜딩 페이지 — 포트폴리오, 핵심 기능 및 프로젝트 쇼케이스 |
| **블로그** | `blog/index.html` | 개발 아티클 및 튜토리얼 — 카테고리 필터 및 검색 기능 포함 |
| **개발 도구** | `tools/index.html` | 브라우저 기반 개발 도구 모음 (JSON 포매터, Base64 변환기, 그라디언트 생성기, 컬러 팔레트 생성기) |

---

## 🚀 빠른 시작

```bash
# 레포지토리 클론
git clone <your-repo-url>
cd vivecoding

# 로컬 개발 서버 시작 (Python)
python3 -m http.server 8080

# 브라우저에서 아래 주소로 접속:
# 메인:  http://localhost:8080/
# 블로그:  http://localhost:8080/blog/
# 개발 도구: http://localhost:8080/tools/
```

---

## 📁 저장소 구조

```
vivecoding/
├── AGENTS.md              # AI 에이전트 가이드라인 (가장 먼저 읽어보세요!)
├── DESIGN.md              # 디자인 시스템 토큰 및 스타일 가이드
├── README.md              # 본 문서
├── skills/
│   ├── component-builder.md   # 스킬: UI 컴포넌트 빌더
│   ├── seo-optimizer.md       # 스킬: SEO 메타데이터 최적화
│   └── animation-enhancer.md  # 스킬: 스크롤 및 호버 애니메이션 강화
├── index.html             # 메인 랜딩 페이지
├── style.css              # 글로벌 디자인 시스템 스타일 (단일 CSS 소스)
├── main.js                # 메인 사이트 자바스크립트 (애니메이션, 패럴랙스, 카운터 등)
├── blog/
│   ├── index.html         # 필터 탭 및 검색 기능이 포함된 블로그 페이지
│   └── blog.js
└── tools/
    ├── index.html         # 개발자 유틸리티 도구 페이지
    └── tools.js
```

---

## 🤖 AI 네이티브 파일

### `AGENTS.md`
AI 코딩 에이전트를 위한 지시문 레이어입니다. 프로젝트 역할, 사용 명령어, 디렉토리 구조, 코딩 규칙 및 엄격한 제약 조건을 정의합니다. 이 저장소에서 협업하는 Antigravity, Claude, Cursor, Copilot 등의 모든 에이전트가 가장 먼저 읽고 준수하는 파일입니다.

### `DESIGN.md`
디자인 시스템의 단일 진실 공급원(Single Source of Truth)입니다. YAML 형식의 디자인 토큰(색상, 여백, 타이포그래피, 그림자 등)과 화이트/라이트 글래스모피즘 테마를 구성하기 위한 규칙을 담고 있습니다. 모든 CSS `var()` 값은 이 파일의 토큰을 기반으로 정의됩니다.

### `skills/` 디렉토리
AI 에이전트에게 반복적이고 구체적인 작업을 수행하는 방법을 가르치기 위해 설계된 재사용 가능한 SKILL.md 파일 모음입니다:

| 스킬 파일 | 사용해야 하는 경우 |
|-------|-------------|
| `component-builder.md` | 새로운 UI 섹션, 카드, 네비게이션 바 등을 구축할 때 |
| `seo-optimizer.md` | SEO 메타 태그 및 JSON-LD 스키마를 추가하고 점검할 때 |
| `animation-enhancer.md` | 스크롤 애니메이션, 카운터, 타이핑 효과 등을 적용할 때 |

---

## 🎨 디자인 시스템

**테마:** 라이트 글래스모피즘 (Light Glassmorphism)

| 토큰명 | 값 | 용도 |
|-------|-------|-----|
| `--color-primary` | `#7C3AED` | CTA(호출 유도), 버튼, 주요 강조 포인트 |
| `--color-accent` | `#06B6D4` | 보조 강조 포인트, 뱃지, 태그 |
| `--color-bg` | `#FFFFFF` / `#F8F9FA` | 페이지 배경 (라이트 톤 개선 적용) |
| Heading Font | `Outfit` 800 | 모든 제목 폰트 |
| Body Font | `Inter` 400 | 기본 본문 폰트 |

자세한 토큰 명세는 [`DESIGN.md`](./DESIGN.md) 파일에서 확인할 수 있습니다.

---

## ⚡ 개발자 도구 (in `/tools/`)

| 제공 도구 | 설명 |
|------|-------------|
| 📋 JSON Formatter | 실시간 오류 감지 기능이 포함된 JSON 포맷 정렬, 유효성 검사 및 압축 도구 |
| 🔐 Base64 Encoder | Swap 기능이 지원되는 Base64 텍스트 인코더 및 디코더 |
| 🌈 Gradient Generator | 각도, 타입 조절 및 랜덤 생성 기능이 포함된 CSS 그라디언트 미리보기 도구 |
| 🎨 Color Palette | 유사색, 보색, 삼보색 및 톤인톤 색상 팔레트 생성기 |

---

## 🛠 기술 스택

- **외부 라이브러리 제로** — 바닐라 HTML5, CSS3, ES2024 JavaScript로만 빌드
- **빌드 단계 없음** — 브라우저에서 바로 열어 즉시 작동
- **단일 CSS 파일** — 글로벌 스타일시트는 오직 `style.css` 하나만 사용
- **시맨틱 HTML** — 접근성을 고려한 ARIA 속성, 제목 계층 구조, 랜드마크 롤 적용
- **SEO 최적화** — 모든 페이지에 JSON-LD 스키마, Open Graph 태그, Twitter 카드 기본 제공

---

## 📖 이 저장소에서 AI 에이전트 활용하기

프롬프트를 통해 AI에게 UI 구축을 지시할 때 다음과 같이 명시해 보세요:

```
"AGENTS.md와 DESIGN.md를 참고하여, component-builder 스킬을
 활용한 글래스모피즘 카드 스타일의 [컴포넌트]를 추가해줘.
 그리고 스크롤 페이드인을 위해 animation-enhancer 스킬을 적용해줘."
```

그러면 AI 에이전트는 다음 단계를 거치게 됩니다:
1. `AGENTS.md`에서 프로젝트 제약 및 규칙 확인
2. `DESIGN.md`에서 정확한 색상 토큰 및 컴포넌트 스타일 규격 획득
3. `skills/*.md`에서 특정 태스크를 정밀하게 수행하기 위한 절차 학습 및 반영

---

## 📝 라이선스

MIT 라이선스를 따르며, 자유롭게 활용, 포크 및 학습용으로 사용할 수 있습니다.

---

*Built with ❤️ and AI · DevFlow Studio 2026*
