# 박경민 자기소개 웹페이지

[자기소개 페이지 열기](https://gyungmini306-blip.github.io/codyssey-1-1/)

외부 라이브러리 없이 순수 **HTML · CSS · JavaScript**만으로 만든 반응형 포트폴리오 웹사이트입니다.
이 문서만 순서대로 보면서 **설계 이유 → 코드 위치 → 동작 흐름**을 바로 설명할 수 있도록 정리했습니다.

---

## 1. 프로젝트 개요 및 폴더 구조

| 경로 | 역할 |
| --- | --- |
| [`index.html`](index.html) | 페이지 뼈대와 시맨틱 구조(Hero, About, Skills, Projects, Contact, Footer) |
| [`css/style.css`](css/style.css) | CSS 변수, 다크 모드, Flexbox/Grid 레이아웃, 반응형 스타일 |
| [`js/main.js`](js/main.js) | DOM 조작, 이벤트 처리, 다크 모드 저장, GitHub API 연동, 폼 검증 |
| [`images/profile.png`](images/profile.png) | 자기소개 프로필 이미지 |
| [`screenshots/`](screenshots/) | 데스크톱 · 모바일 · 다크 모드 실행 화면 캡처 |

- **외부 연결**: `index.html`에서 `<link rel="stylesheet" href="css/style.css">`로 CSS를, `<script src="js/main.js" defer></script>`로 JS를 연결합니다. `defer`를 써서 HTML 파싱이 끝난 뒤 스크립트가 안전하게 실행됩니다.
- **제약 준수**: `var`, 인라인 `style="..."`, HTML `onclick="..."`, 외부 프레임워크를 사용하지 않았습니다.

---

## 2. 과제 목표별 핵심 설명 (발표·리뷰 가이드)

### 2-1. HTML 시맨틱 태그를 쓴 이유와 구조 설계 기준
- **왜 사용하는가?**
  - 모든 영역을 `<div>`로만 묶으면 코드만 보고 각 영역의 역할을 알기 어렵습니다.
  - 시맨틱 태그를 쓰면 **검색엔진(SEO)**, **스크린 리더(접근성)**, 그리고 **다른 개발자**가 문서 구조를 즉시 파악할 수 있습니다.
- **설계 기준** ([`index.html`](index.html#L13-L90)):
  - `<header>` / `<nav>`: 상단 고정 영역과 섹션 이동 앵커 링크(`#hero`, `#about`, `#skills`, `#projects`, `#contact`)
  - `<main>`: 페이지의 핵심 본문을 감싸고, 주제별로 5개의 `<section>`(Hero, About, Skills, Projects, Contact)으로 분리
  - `<article>`: 독립적으로 의미를 갖는 GitHub 저장소 카드 1장을 JS에서 `<article class="card">`로 동적 생성 ([`js/main.js`](js/main.js#L79-L87))
  - `<footer>`: 저작권과 GitHub 링크
  - 접근성: 프로필 이미지에 의미 있는 `alt` 속성, 모든 입력 칸에 `<label for="...">`와 `id` 매칭, 에러 문구에 `aria-describedby` 적용

### 2-2. CSS Flexbox vs Grid 차이 및 선택 기준
- **차이점**:
  - **Flexbox (1차원 레이아웃)**: 가로(행) 또는 세로(열) **한 방향**으로 요소를 정렬하고 간격을 배분할 때 유리합니다.
  - **Grid (2차원 레이아웃)**: **행과 열을 동시에** 제어하며, 화면 너비에 따라 카드 열 수를 자동으로 바꿀 때 유리합니다.
- **이 프로젝트의 선택** ([`css/style.css`](css/style.css#L56-L99)):
  - **상단 네비게이션(`nav`) → Flexbox**: 로고를 왼쪽, 메뉴와 버튼을 오른쪽에 한 줄로 정렬 (`display: flex; justify-content: space-between; align-items: center;`)
  - **프로젝트 카드(`.cards`) → Grid**: `grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))`로 화면이 좁으면 1열, 넓어지면 2~3열로 자동 배치
- **모바일 퍼스트 반응형**: 기본 스타일을 모바일 기준으로 작성하고, `768px`(태블릿: 햄버거 숨기고 가로 메뉴 표시)과 `1024px`(데스크톱: 본문 최대 폭 `960px` 제한)에서 `@media (min-width: ...)`로 확장했습니다 ([`css/style.css`](css/style.css#L157-L180)).

### 2-3. `querySelector`로 DOM 선택 & `addEventListener`로 이벤트 연결
- **동작 흐름**: `querySelector` / `querySelectorAll`로 제어할 HTML 요소를 가져온 뒤, `addEventListener`로 사용자 행동(`click`, `scroll`, `input`, `submit`)이 일어났을 때 실행할 함수를 연결합니다.
- **실제 예시 — 모바일 햄버거 메뉴** ([`js/main.js`](js/main.js#L35-L48)):
  ```js
  const hamburger = document.querySelector(".hamburger");
  const menu = document.querySelector(".menu");

  const setMenu = (open) => {
    menu.classList.toggle("active", open);
    hamburger.setAttribute("aria-expanded", String(open));
  };

  hamburger.addEventListener("click", () => setMenu(!menu.classList.contains("active")));
  ```
  - `768px` 미만에서 ☰ 버튼을 클릭하면 `active` 클래스를 붙였다 떼어 메뉴를 열고 닫습니다.
  - `document.querySelectorAll(".menu a").forEach(...)`로 메뉴 항목을 눌렀을 때도 자동으로 닫히게 했습니다.

### 2-4. ES6+ 문법(화살표 함수, 구조분해 할당, `map`/`filter`/`forEach`)
- **화살표 함수 (`=>`)**: 이벤트 콜백이나 짧은 변환 함수를 간결하게 작성합니다 (`renderTheme`, `createCard`, `validate` 등).
- **구조분해 할당 + 템플릿 리터럴** ([`js/main.js`](js/main.js#L79-L87)):
  ```js
  const createCard = ({ name, description }) => {
    const card = document.createElement("article");
    const url = `https://github.com/${githubUser}/${encodeURIComponent(name)}`;
    card.innerHTML = `<h3><a href="${url}"></a></h3><p></p>`;
    card.querySelector("a").textContent = name;
    card.querySelector("p").textContent = description || "설명 없음";
    return card;
  };
  ```
  - API 응답 객체에서 필요한 `name`, `description`만 바로 꺼내 쓰고, URL은 템플릿 리터럴로 조합합니다. (XSS 방지를 위해 텍스트는 `textContent`로 안전하게 삽입)
- **배열 메서드**:
  - `map`: `repos.map(createCard)` — GitHub 저장소 데이터 배열을 DOM 카드 배열로 1:1 변환 ([`js/main.js`](js/main.js#L104))
  - `filter`: `fields.filter((id) => !validate(id))` — 폼 제출 시 유효성 검사를 통과하지 못한 필드만 추려 첫 오류 칸에 포커스 이동 ([`js/main.js`](js/main.js#L158))
  - `forEach`: 메뉴 링크, `.fade` 섹션, 폼 입력 필드를 순회하며 이벤트/옵저버 등록 ([`js/main.js`](js/main.js#L45-L47), [`L71`](js/main.js#L71), [`L147`](js/main.js#L147))

### 2-5. `fetch` + `async/await` 비동기 처리와 UI 상태 표현
- **왜 비동기(`async/await`)를 쓰는가?**
  - 네트워크 요청은 응답까지 시간이 걸립니다. 비동기로 처리해야 데이터를 기다리는 동안에도 스크롤이나 다크 모드 버튼 등 다른 UI가 멈추지 않습니다.
- **구현 흐름** ([`js/main.js`](js/main.js#L90-L120)):
  1. `loadProjects()` 시작 시 즉시 `renderProjects("loading")` 호출
  2. `await fetch("https://api.github.com/users/gyungmini306-blip/repos")`로 공개 저장소 목록 요청
  3. `fetch`는 403(레이트 리밋)·404 같은 HTTP 오류에서 자동으로 예외를 던지지 않으므로 `if (!res.ok) throw new Error(res.status)`로 직접 확인
  4. `try/catch`로 네트워크 끊김과 HTTP 오류를 모두 잡아 에러 UI와 **다시 시도** 버튼 표시

| 상태 | 조건 | 화면에 표시되는 UI |
| --- | --- | --- |
| 로딩 (`loading`) | API 요청 직후 | `"로딩 중..."` 안내 문구 |
| 성공 (`success`) | 응답 정상 & 저장소 1개 이상 | `repos.map(createCard)`로 카드 목록 렌더링 |
| 빈 상태 (`empty`) | 응답 정상 & 저장소 0개 | `"표시할 프로젝트가 없습니다."` |
| 에러 (`error`) | 네트워크 실패 또는 `!res.ok` (403 등) | `"프로젝트를 불러올 수 없습니다."` + **다시 시도** 버튼 |

### 2-6. "이벤트 → 상태 변경 → DOM 업데이트" 흐름 (React 상태-렌더링의 기초)
이 페이지의 핵심 기능은 모두 **사용자 이벤트 발생 → 상태(변수/데이터) 변경 → 렌더링 함수가 DOM 갱신**의 단방향 흐름으로 설계했습니다.

| 기능 | ① 사용자 이벤트 | ② 상태 변경 | ③ DOM 업데이트 |
| --- | --- | --- | --- |
| **다크 모드** ([`L1-L32`](js/main.js#L1-L32)) | 테마 버튼 `click` | `theme` (`"light"` ↔ `"dark"`) 변경 + `localStorage` 저장 | `renderTheme()`가 `<html data-theme>`과 `aria-pressed` 갱신 |
| **GitHub API** ([`L90-L120`](js/main.js#L90-L120)) | 페이지 로드 / 재시도 버튼 `click` | 요청 상태(`loading` → `success` / `empty` / `error`) 변경 | `renderProjects()`가 상태 문구·재시도 버튼·카드 목록 갱신 |
| **문의 폼 검증** ([`L124-L166`](js/main.js#L124-L166)) | 필드 `input` / 폼 `submit` (`preventDefault`) | 각 필드 유효성 상태(`error` 문자열) 계산 | 에러 문구·`aria-invalid` 갱신, 모두 통과 시 성공 문구 표시 후 `reset()` |
| **모바일 메뉴** ([`L35-L48`](js/main.js#L35-L48)) | 햄버거 버튼 / 메뉴 링크 `click` | 열림 상태(`open`: `true` / `false`) 변경 | `setMenu()`가 `.menu.active` 클래스와 `aria-expanded` 갱신 |

---

## 3. 인터랙션 기준값 및 보너스 기능

- **보너스 과제 (시스템 다크 모드 감지)**: `localStorage`에 저장된 선택이 없으면 `window.matchMedia("(prefers-color-scheme: dark)").matches`로 운영체제 테마를 자동 적용합니다 ([`js/main.js`](js/main.js#L4-L15)).

| 항목 | 설정 기준값 | 동작 설명 |
| --- | --- | --- |
| 네비게이션 스타일 변경 | `window.scrollY >= 60` | 상단 `header`에 `scrolled` 클래스를 붙여 배경색 변경 ([`js/main.js`](js/main.js#L54)) |
| 스크롤 탑 버튼 표시 | `window.scrollY >= 300` | 우측 하단 `↑` 버튼 표시, 클릭 시 맨 위로 부드럽게 이동 ([`js/main.js`](js/main.js#L55-L60)) |
| 스크롤 애니메이션 | `IntersectionObserver` `threshold: 0.2` | `.fade` 섹션(소개·기술)이 20% 이상 보이면 `visible` 클래스로 페이드인 ([`js/main.js`](js/main.js#L64-L71)) |

---

## 4. 실행 화면 (스크린샷)

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱](screenshots/desktop.png) | ![모바일](screenshots/mobile.png) | ![다크 모드](screenshots/dark.png) |
