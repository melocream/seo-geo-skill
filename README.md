# SEO + GEO 스킬 — 내 사이트를 검색과 AI 답변에 잡히게

> 코드를 고칠 수 있는 웹사이트라면 어디든 **15분 안에** SEO(검색 노출) + GEO(AI 답변 인용) 기본기를 깔아 주는 무료 Claude Code 스킬입니다.
> 순수 HTML, Next.js, React·Vite, Astro, Nuxt, SvelteKit, Hugo, Jekyll, 워드프레스·PHP 모두 지원해요. 스킬이 사이트 구조를 먼저 알아보고, 거기에 맞는 방식으로 설치합니다.

🇺🇸 English: [README_EN.md](./README_EN.md)

---

## 3줄 요약

1. **설치:** `git clone https://github.com/melocream/seo-geo-skill.git ~/.claude/skills/seo-geo-full`
2. **사용:** 내 사이트 폴더에서 Claude Code를 열고 → "이 사이트에 SEO·GEO 기본 세팅 해 줘"
3. **마무리:** 배포 후 구글 서치 콘솔·네이버 서치어드바이저에 사이트맵 제출 (직접 한 번)

---

## 이런 분께

- 홈페이지·서비스 사이트를 만들었는데 구글·네이버 검색, 구글 AI 개요, 네이버 AI 브리핑, ChatGPT 검색에 잘 안 나오는 분
- robots.txt, 사이트맵, 구조화 데이터를 어디서부터 해야 할지 모르는 분
- 바이브 코딩으로 사이트를 만들고 SEO는 못 챙긴 분

## 스킬이 해 주는 것

| 항목                       | 내용                                                                                                                               |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **사이트 구조 감지**       | 프로젝트 파일을 보고 HTML/Next.js/Vite/Astro/Nuxt/SvelteKit/Hugo/Jekyll/워드프레스 중 무엇인지 판단하고, 파일을 어디에 넣을지 정함 |
| **robots.txt**             | AI **검색** 크롤러(ChatGPT 검색·Claude·Perplexity)는 허용, AI **학습** 크롤러만 골라서 막을 수 있게 정리                           |
| **사이트맵**               | 프레임워크 기본 기능이 있으면 그걸 쓰고, 없으면 설치 없이 도는 생성 스크립트로 만듦                                                |
| **머리말 태그**            | 페이지 제목·설명·대표 URL(canonical)·공유 미리보기(Open Graph)·다국어(hreflang)                                                    |
| **구조화 데이터(JSON-LD)** | 회사·웹사이트 정보, 화면에 보이는 FAQ — 실제 보이는 내용만 마크업                                                                  |
| **GEO 가이드 문서**        | 첫 문단에 바로 답하기, 인용되기 좋은 숫자·출처, 구글·네이버·ChatGPT별 팁, 측정 방법                                                |
| **배포 후 체크리스트**     | 서치 콘솔 생성형 AI 설정, 네이버 사이트맵+RSS 제출, 리치 결과 테스트                                                               |

## 사이트별 지원 방식

| 사이트                             | 방식                      | 넣는 곳 (예)                                                                           |
| ---------------------------------- | ------------------------- | -------------------------------------------------------------------------------------- |
| Next.js 14+ App Router             | **Track A** · 타입 템플릿 | `app/sitemap.ts`, `app/robots.ts`, 레이아웃 메타데이터                                 |
| 순수 HTML / 정적 사이트            | **Track B** · 공용 템플릿 | 사이트 루트의 `robots.txt`, `sitemap.xml`, 각 페이지 `<head>`                          |
| React·Vue (Vite)                   | Track B                   | `public/` + `index.html` (화면을 자바스크립트로만 그리면 주요 페이지 사전 렌더링 권장) |
| Astro · Nuxt · SvelteKit           | Track B                   | `public/`·`static/` + 기본 레이아웃 head, 공식 사이트맵 모듈                           |
| Hugo · Jekyll                      | Track B                   | 기본/플러그인 사이트맵 + head partial                                                  |
| 워드프레스·PHP                     | Track B                   | 기본 사이트맵(`/wp-sitemap.xml`) + 테마 `header.php`/`wp_head`                         |
| 윅스·아임웹 등 코드 접근 없는 빌더 | 설치 대신 안내            | GEO 가이드의 수동 체크리스트                                                           |

---

## 무엇이 들어 있나

```
seo-geo-skill/
├── SKILL.md                         ← Claude Code 스킬 정의 (0단계 감지 → Track A/B → 보고 · 자주 하는 실수)
├── templates/
│   ├── static/                      ← Track B: 어떤 사이트에도 쓰는 공용 템플릿
│   │   ├── robots.txt               ← AI 검색 허용 · 학습 차단은 선택
│   │   ├── head-seo.html            ← 제목·설명·canonical·OG + 회사/웹사이트 JSON-LD
│   │   ├── faq-section.html         ← 화면에 보이는 FAQ + 같은 내용의 FAQ JSON-LD
│   │   └── make-sitemap.mjs         ← .html 파일로 sitemap.xml 생성 (설치할 것 없음)
│   ├── app/ · lib/                  ← Track A: Next.js App Router 타입 템플릿
│   │   ├── app/sitemap.ts · robots.ts · [locale]/layout.tsx.example
│   │   └── lib/schema.ts · faq-schema.ts
│   └── docs/GEO_GUIDE.md            ← 전략·엔진별 팁·측정 가이드
├── examples/                        ← 페이지별 Service/FAQ/ItemList 예시 (Next.js)
├── README_EN.md
└── LICENSE                          ← MIT
```

---

## Claude Code로 쓰기 (추천)

```bash
git clone https://github.com/melocream/seo-geo-skill.git ~/.claude/skills/seo-geo-full
```

```
나:     이 사이트에 SEO·GEO 기본 세팅 해 줘
Claude: 사이트 구조를 보니 순수 HTML 정적 사이트예요 (Track B).
        회사명, 대표 도메인(리다이렉트 후 최종 주소), 한 줄 소개, 연락 이메일을 알려 주세요.
나:     데이터랩 / https://www.example.com / 데이터로 답하는 리서치 / hello@example.com
Claude: robots.txt · sitemap.xml · 각 페이지 <head> 태그 · 회사 정보 JSON-LD를 넣었어요.
        /robots.txt, /sitemap.xml, 페이지 소스에서 확인했습니다.
        남은 일: 구글 서치 콘솔·네이버 서치어드바이저에 사이트맵 제출.
```

바로 쓰는 요청 문장:

- "이 사이트에 SEO·GEO 기본 세팅 해 줘"
- "서비스 페이지에 FAQ 섹션이랑 FAQ 구조화 데이터 같이 넣어 줘"
- "robots.txt에서 AI 학습 크롤러만 막고 검색 크롤러는 열어 줘"
- "GEO 가이드 기준으로 이 페이지 첫 문단을 질문에 바로 답하게 고쳐 줘"

---

## 직접 설치 (Claude Code 없이)

### 어떤 사이트든 (Track B)

1. `templates/static/robots.txt` → 사이트 루트(`/robots.txt`로 열리는 곳)에 복사, 도메인 교체
2. 사이트맵: 프레임워크 기능이 없으면
   ```bash
   node templates/static/make-sitemap.mjs <빌드된-사이트-폴더> https://www.example.com > <빌드된-사이트-폴더>/sitemap.xml
   ```
3. `templates/static/head-seo.html` 내용을 공통 `<head>`(레이아웃)에 넣고 값 교체
4. FAQ가 있는 페이지는 `templates/static/faq-section.html` 사용 (화면에 보이는 내용만 마크업)
5. 페이지 소스 보기로 태그가 **서버에서 오는 HTML**에 들어 있는지 확인

### Next.js App Router (Track A)

```bash
cp templates/lib/schema.ts      your-project/lib/schema.ts
cp templates/lib/faq-schema.ts  your-project/lib/faq-schema.ts
cp templates/app/sitemap.ts     your-project/app/sitemap.ts
cp templates/app/robots.ts      your-project/app/robots.ts
cp templates/docs/GEO_GUIDE.md  your-project/docs/GEO_GUIDE.md
```

- `templates/app/[locale]/layout.tsx.example`을 참고해 레이아웃에 회사·웹사이트 JSON-LD와 메타데이터 추가
- `app/sitemap.ts`의 `pages` 배열을 내 페이지로 수정
- `.env.local`에 `NEXT_PUBLIC_SITE_URL=https://www.yoursite.com`
- 페이지별 스키마는 `examples/page-schema-examples.tsx` 참고 (`buildServiceSchema`, `buildItemListSchema`, `generateFAQSchema`)

### 배포 후 (공통)

- [ ] 구글 서치 콘솔: 사이트맵 제출 + 생성형 AI 설정에 사이트가 포함됐는지 확인
- [ ] 네이버 서치어드바이저: 사이트 등록, 사이트맵 **+ RSS** 제출, 주요 페이지 수집 요청
- [ ] [리치 결과 테스트](https://search.google.com/test/rich-results)로 구조화 데이터 확인
- [ ] 대표 검색어 5~10개를 구글·네이버·ChatGPT에서 검색해 출처 표기 기록 (월 1회)

---

## 알아 둘 기준 (2026년 12월)

- **구글 AI 개요·AI 모드:** 따로 "AI용 SEO"가 있는 게 아니라 기본 SEO 위에서 돌아가요. 페이지가 색인되고 스니펫을 보여 줄 수 있어야 하고, 서치 콘솔 생성형 AI 설정에 포함돼야 합니다. ([Google 가이드](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide))
- **구조화 데이터:** AI 전용 스키마는 필요 없어요. 화면에 보이는 내용을 정확히 설명할 때만 도움이 됩니다.
- **네이버 AI 브리핑:** 네이버에 수집된 문서에서 출처를 골라요. 서치어드바이저 등록·사이트맵·RSS가 출발점이고, 출처 선정 기준과 인용 지표는 공개돼 있지 않아요.
- **llms.txt:** 구글 검색은 쓰지 않고, 2026년 서버 로그 조사에서도 AI 크롤러가 거의 읽지 않았어요. robots.txt와 사이트맵이 더 중요합니다.

## 하지 말 것

| 하지 말 것                             | 이유                                                                 |
| -------------------------------------- | -------------------------------------------------------------------- |
| llms.txt 같은 "AI 전용" 파일만 믿기    | 구글 검색은 무시, AI 크롤러도 거의 안 읽음                           |
| AI용으로 글을 잘게 자르거나 다시 쓰기  | 구글이 명시적으로 필요 없다고 함. 사람에게 좋은 글 하나가 둘 다 충족 |
| 화면에 없는 FAQ·정보를 코드로만 마크업 | 보이는 내용만 마크업해야 함                                          |
| AI 봇을 한 줄로 전부 차단              | AI 검색 답변에서도 빠짐 — 검색용·학습용 구분                         |
| 가짜 언급·백링크 만들기                | 스팸으로 잡힘                                                        |
| 비슷한 페이지 여러 개 찍어내기         | 좋은 페이지 하나가 비슷한 열 개보다 나음                             |

자세한 내용과 "자주 하는 실수" 표는 `SKILL.md`, 전략은 `templates/docs/GEO_GUIDE.md`에 있어요.

---

## 포함하지 않는 것

- 공유 미리보기 이미지(OG 이미지) 제작 — 태그 자리만 넣어 드려요
- 블로그 글 작성·관리
- 서치 콘솔·서치어드바이저 계정 만들기와 제출 — 직접 한 번 (체크리스트 제공)

---

## 업데이트 기록

- **v2.0 (2026-12-23)** — Next.js 전용 → 모든 웹사이트 지원. 0단계 사이트 구조 감지, 공용 템플릿 `templates/static/`(robots.txt, head 태그+JSON-LD, FAQ, 설치 없는 사이트맵 생성 스크립트), 자바스크립트로만 그리는 사이트 주의사항
- **v1.2 (2026-12-23)** — 네이버 AI 브리핑 대응(서치어드바이저 사이트맵+RSS), 구글 AI 모드·AI 개요 노출 조건(서치 콘솔 생성형 AI 설정), AI 검색·학습 크롤러 구분, "자주 하는 실수" 표, 구조화 데이터 설명을 구글 공식 입장에 맞춤
- **v1.1 (2026-05)** — Google 생성형 AI 검색 가이드 반영
- **v1.0 (2026-05)** — 실제 운영 사이트(Hypemarc)에서 쓰던 패턴을 추출

## 관련 스킬

- [ga4-full-tagging-skill](https://github.com/melocream/ga4-full-tagging-skill) — 함께 쓰면 분석 + 검색 기반 완성

## 만든 사람

유튜브 [데이터가 답이다](https://www.youtube.com/channel/UCSw817XNpeHEzaEy18y3iew) · 공개 텔레그램 [t.me/AnswerInData](https://t.me/AnswerInData)
써 보고 막히는 곳은 이슈로 남겨 주세요.

## 라이선스

MIT. 상업·개인 프로젝트 모두 자유롭게 사용 가능.
