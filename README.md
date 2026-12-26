# 박경민 자기소개 웹페이지

- **배포 사이트**: https://gyungmini306-blip.github.io/codyssey-1-1/
- **사용 기술**: 순수 HTML, CSS, JavaScript (외부 라이브러리 미사용)
- **구성**: `index.html`, `css/style.css`, `js/main.js`, `images/profile.png`

---

## 핵심 개념 한눈에 설명하기

### 1. 시맨틱 태그를 왜 썼나요?
> **한 줄 요약**: `div`만 쓰면 구조를 알기 어렵지만, 시맨틱 태그는 태그 이름만 보고 역할을 바로 알 수 있습니다.

- 검색엔진(SEO)과 스크린 리더(접근성)가 페이지 구조를 잘 이해할 수 있습니다.
- **설계 기준** ([`index.html`](index.html#L13-L91)):
  - 상단 메뉴는 `<header>`와 `<nav>`
  - 본문은 `<main>` 안에 주제별 `<section>` (Hero, About, Skills, Projects, Contact)
  - GitHub 프로젝트 카드 한 장씩은 독립된 글이라 `<article>`로 생성 ([`js/main.js`](js/main.js#L81))
  - 하단 저작권과 링크는 `<footer>`

---

### 2. Flexbox와 Grid는 언제 나눠 썼나요?
> **한 줄 요약**: 한 줄 정렬은 **Flexbox**, 행과 열이 함께 바뀌는 카드 목록은 **Grid**를 썼습니다.

- **Flexbox (1차원)** — 상단 메뉴 `nav`, 언어 필터 버튼 `.filters`: 요소를 한 줄로 정렬 ([`css/style.css`](css/style.css#L56-L62))
- **Grid (2차원)** — 프로젝트 카드 `.cards`: 화면 너비에 맞춰 1열~3열로 자동 조절 (`auto-fit`, `minmax`) ([`css/style.css`](css/style.css#L108-L112))
- **반응형**: 모바일 기준으로 먼저 만들고, `768px`(태블릿)에서 햄버거 버튼을 숨기고 가로 메뉴를 띄우며 `1024px`(데스크톱)에서 본문 폭을 제한했습니다.

---

### 3. DOM 선택과 이벤트 연결은 어떻게 하나요?
> **한 줄 요약**: `querySelector`로 요소를 찾고, `addEventListener`로 클릭·입력·스크롤 동작을 연결했습니다.

- HTML에 `onclick`을 쓰지 않고 JS에서 이벤트를 연결했습니다 ([`js/main.js`](js/main.js#L31-L45)).
- **예시 (모바일 햄버거 메뉴)**:
  1. `.hamburger`와 `.menu` 요소를 `querySelector`로 선택
  2. 버튼에 `click` 이벤트 연결
  3. 클릭할 때마다 `menu.classList.toggle("active", open)`으로 메뉴를 열거나 닫음

---

### 4. 화살표 함수, 구조분해 할당, `map`/`filter`는 어디에 썼나요?
> **한 줄 요약**: 코드를 짧고 읽기 쉽게 만들고, 배열 데이터를 깔끔하게 변환·필터링하기 위해 썼습니다.

- **화살표 함수**: 이벤트 콜백과 `createCard`, `validate` 같은 함수를 간결하게 작성
- **구조분해 할당**: `({ name, description, language }) => ...`로 GitHub 데이터에서 필요한 값만 바로 꺼내 사용 ([`js/main.js`](js/main.js#L80))
- **`map`**: `filtered.map(createCard)` — 저장소 목록을 카드 HTML 요소로 하나씩 변환 ([`js/main.js`](js/main.js#L97))
- **`filter`**:
  - `allRepos.filter(...)` — 선택한 언어의 프로젝트만 걸러내기 (보너스) ([`js/main.js`](js/main.js#L94-L96))
  - `fields.filter((id) => !validate(id))` — 폼 제출 시 틀린 입력칸만 골라내기 ([`js/main.js`](js/main.js#L194))

---

### 5. `fetch` + `async/await`로 GitHub API는 어떻게 처리했나요?
> **한 줄 요약**: 데이터를 기다리는 동안 화면이 멈추지 않게 비동기로 요청하고, 결과를 4가지 상태 화면으로 나눴습니다.

- `loadProjects()`에서 `fetch`로 내 GitHub 저장소 목록을 가져오고, `try/catch`로 오류를 잡습니다 ([`js/main.js`](js/main.js#L143-L155)).
- `403`(요청 제한) 같은 오류는 `if (!res.ok) throw`로 직접 에러 처리합니다.

| 상태 | 화면에 보이는 내용 |
| --- | --- |
| 로딩 중 | `"로딩 중..."` |
| 성공 | 언어별 필터 버튼 + 저장소 카드 목록 |
| 빈 데이터 | `"표시할 프로젝트가 없습니다."` |
| 에러 (403 등) | `"프로젝트를 불러올 수 없습니다."` + **다시 시도** 버튼 |

---

### 6. 이벤트 → 상태 변경 → DOM 업데이트 흐름 (React의 기초)
> **한 줄 요약**: 사용자가 행동하면 상태 값을 먼저 바꾸고, 그 상태에 맞춰 화면(DOM)을 다시 그립니다.

| 기능 | 이벤트 | 상태 변경 | 화면 업데이트 |
| --- | --- | --- | --- |
| **다크 모드** | 테마 버튼 클릭 | `theme` 변경 + `localStorage` 저장 | `data-theme` 속성 변경 ([`L1-L29`](js/main.js#L1-L29)) |
| **GitHub 프로젝트** | 페이지 로드 / 재시도 클릭 | `loading` → `success` / `empty` / `error` | 안내 문구·재시도 버튼·필터·카드 교체 ([`L126-L155`](js/main.js#L126-L155)) |
| **언어별 필터링 (보너스)** | 언어 버튼 클릭 | `selectedLang` 변경 | `allRepos.filter()`로 해당 언어 카드만 재렌더링 ([`L93-L116`](js/main.js#L93-L116)) |
| **문의 폼** | 입력 / 제출 (`preventDefault`) | 각 칸의 에러 메시지 계산 | 에러 표시 또는 성공 문구 출력 ([`L160-L202`](js/main.js#L160-L202)) |

---

## 보너스 및 스크롤 기준값

- **보너스 (프로젝트 언어별 필터링)**: GitHub API 응답에서 언어 목록을 뽑아 필터 버튼을 만들고, 클릭 시 `array.filter()`로 해당 언어 저장소만 보여줍니다 ([`js/main.js`](js/main.js#L93-L116)).
- **헤더 배경 변경**: 스크롤 `60px` 이상 ([`js/main.js`](js/main.js#L51))
- **맨 위로 버튼 표시**: 스크롤 `300px` 이상 ([`js/main.js`](js/main.js#L52))
- **스크롤 애니메이션**: `IntersectionObserver` `threshold: 0.2` (영역이 20% 보일 때 표시) ([`js/main.js`](js/main.js#L61-L68))

---

## 실행 화면

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱](screenshots/desktop.png) | ![모바일](screenshots/mobile.png) | ![다크 모드](screenshots/dark.png) |
