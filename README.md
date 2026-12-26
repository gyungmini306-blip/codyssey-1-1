# 박경민 자기소개 웹페이지

- **배포 사이트**: https://gyungmini306-blip.github.io/codyssey-1-1/
- **사용 기술**: 순수 HTML, CSS, JavaScript (외부 라이브러리 미사용)
- **폴더 구조**: `index.html`, `css/style.css`, `js/main.js`, `images/`, `screenshots/`

## 과제 소개
별도 도구 없이 웹의 기본 3가지 언어(**HTML · CSS · JavaScript**)만으로 만든 **반응형 자기소개 웹사이트**입니다.
PC·태블릿·모바일 어디서든 보기 좋게 바뀌며, **다크 모드(새로고침해도 유지), 모바일 햄버거 메뉴, 부드러운 스크롤, 문의 입력 검사**가 동작합니다.
또한 내 **GitHub 저장소 목록을 자동으로 불러와** 카드로 보여주고, 보너스로 **언어별 필터링** 버튼까지 만들어 GitHub Pages에 공개했습니다.

- **HTML**: 글·이미지·버튼을 배치하는 **웹페이지의 뼈대**
- **CSS**: 색상·여백·화면 크기별 배치를 꾸미는 **디자인**
- **JavaScript(JS)**: 버튼 클릭·스크롤·외부 데이터 불러오기 같은 **동작**

---

## 핵심 개념 정리 (과제 목표 Q&A)

**Q1. 시맨틱 태그를 왜 썼고, 어떻게 나눴나요?**
- 💡 **쉽게 말해**: 신문에 제목·본문·기사·꼬리말 이름표를 붙이는 것과 같습니다.
- 이름 없는 상자(`div`)만 쓰면 구조를 알기 어려워서, 상단 메뉴는 `<header>`·`<nav>`, 본문은 `<main>`·`<section>`, 프로젝트 카드 한 장씩은 `<article>`, 하단은 `<footer>`로 나눴습니다 ([`index.html`](index.html#L13-L91)).
- 접근성을 위해 프로필 이미지에 `alt`를 넣고, 폼 입력칸에 `<label for-id>`와 `aria-describedby`·`aria-invalid`, 버튼에 `aria-pressed`·`aria-expanded`를 적용했습니다.

![시맨틱 태그 구조도](images/semantic-layout.svg)

**Q2. Flexbox · Grid 선택 기준과 모바일 퍼스트 이유는?**
- 💡 **쉽게 말해**: **Flexbox는 기차 한 줄(가로/세로 한 방향)**, **Grid는 달력·바둑판(가로+세로 동시에)**입니다.
- 한 줄로 나란히 놓는 상단 메뉴·필터 버튼은 **Flexbox**, 화면 크기에 따라 줄 수가 바뀌는 프로젝트 카드 목록은 **Grid(`auto-fit`, `minmax`)**를 썼습니다 ([`css/style.css`](css/style.css#L56-L112)).
- **모바일 퍼스트를 택한 이유**: 작은 모바일 화면에서 핵심 콘텐츠와 단순한 레이아웃부터 먼저 설계하고, `min-width` 미디어쿼리로 큰 화면 스타일만 점진적으로 추가해 불필요한 CSS 덮어쓰기를 줄여 성능과 유지보수에 유리합니다 (`768px` 태블릿: 햄버거 숨김·가로 메뉴 표시, `1024px` 데스크톱: 본문 최대 폭 `960px` 고정) ([`css/style.css`](css/style.css#L175-L200)).

![Flexbox와 Grid 비교](images/flex-vs-grid.svg)

**Q3. `querySelector` + `addEventListener` 선택 이유와 Q4. `filter` · `map` 흐름은?**
- 💡 **쉽게 말해**: `querySelector`는 **버튼을 손가락으로 짚는 것**, `addEventListener`는 **"눌리면 메뉴를 열어!"라고 약속**하는 것입니다 ([`js/main.js`](js/main.js#L40-L54)).
- **`onclick` 대신 `addEventListener`를 쓴 이유**: HTML(구조)과 JS(동작)를 분리해 유지보수가 쉬워지고, 한 요소에 여러 이벤트를 덮어쓰지 않고 등록할 수 있으며, 상태 분기(`state.projectStatus === "loading"` 체크)나 `removeEventListener`로 중복 실행도 안전하게 제어할 수 있습니다.
- 💡 **`filter` → `map` → 렌더 순서**: `state.repos.filter(...)`로 선택한 언어(예: Python)만 걸러낸 뒤, `.map(createCard)`로 카드 DOM을 만들고 `cards.replaceChildren(...)`로 화면에 그립니다. 화살표 함수와 구조분해(`{ name, description, language }`)로 코드를 간결하게 유지했습니다 ([`js/main.js`](js/main.js#L87-L106)).

![DOM 이벤트와 filter/map 흐름](images/js-dom-es6.svg)

**Q5. `fetch` + `async/await`(비동기)로 GitHub 데이터를 왜 그렇게 불러오나요?**
- 💡 **쉽게 말해**: **배달을 시켜두고 음식이 올 때까지 멈춰 있지 않고 폰을 계속 쓰는 것**과 같습니다.
- GitHub에서 목록을 기다리는 동안 화면이 멈추지 않게 `async/await`로 요청하고, `try/catch`와 `if (!res.ok)` 검사로 4가지 상태를 구분합니다 ([`js/main.js`](js/main.js#L133-L164)).

| 상태 | 조건 | 화면 UI |
| --- | --- | --- |
| `loading` | 요청 시작 직후 | `"로딩 중..."` 표시 (중복 요청 차단) |
| `success` | 응답 정상 & 1개 이상 | 언어별 필터 버튼 + 프로젝트 카드 렌더링 |
| `empty` | 응답 정상 & 0개 | `"표시할 프로젝트가 없습니다."` 표시 |
| `error` | 네트워크 오류 / 403 등 | `"프로젝트를 불러올 수 없습니다."` + **다시 시도** 버튼 |

```mermaid
flowchart TD
    A["페이지 로드 / 다시 시도 클릭"] --> B["로딩 중..."]
    B --> C{"GitHub API 응답"}
    C -- "성공 (데이터 있음)" --> D["언어 버튼 생성 + 카드 렌더링"]
    D --> E["언어 버튼 클릭 (보너스)"]
    E --> F["state.repos.filter()로 해당 언어 카드만 표시"]
    C -- "성공 (0개)" --> G["표시할 프로젝트가 없습니다"]
    C -- "실패 (403 등)" --> H["에러 문구 + 다시 시도 버튼"]
    H --> A
```

**Q6. 중앙 `state` 객체와 이벤트 → 상태 변경 → DOM 업데이트 흐름(React 기초)은?**
- 💡 **쉽게 말해**: **전등 스위치 누르기(이벤트) → 켜짐/꺼짐 상태 바뀜(상태) → 불이 켜짐(화면 변화)** 순서입니다.
- 흩어진 전역 변수 대신 **`const state = { theme, menuOpen, projectStatus, repos, selectedLang }`** 중앙 상태 객체 한곳에서 관리해, 상태와 화면이 어긋나지 않게 일관성을 유지했습니다 ([`js/main.js`](js/main.js#L1-L8)).

| 기능 | 이벤트 | 중앙 `state` 변경 | DOM 업데이트 |
| --- | --- | --- | --- |
| 다크 모드 | 테마 버튼 클릭 | `state.theme` 변경 + `localStorage` 저장 | `data-theme`, `aria-pressed` 갱신 |
| 모바일 메뉴 | ☰ 버튼 / 링크 클릭 | `state.menuOpen` 전환 | `.menu.active`, `aria-expanded` 갱신 |
| GitHub API | 로드 / 재시도 클릭 | `state.projectStatus`, `state.repos` 갱신 | 상태 문구·재시도 버튼·카드 교체 |
| 언어 필터 | 언어 버튼 클릭 | `state.selectedLang` 변경 | `filter()` → `map()` 카드 재렌더 |

```mermaid
flowchart LR
    E["1. 사용자 행동 (클릭 · 입력 · 로드)"] --> S["2. 중앙 state 변경 (theme · menuOpen · selectedLang · projectStatus)"]
    S --> D["3. 화면 업데이트 (DOM 다시 그리기)"]
```

---

## 보너스 및 기준값

- **보너스 (언어별 프로젝트 필터링)**: `Python`, `JavaScript` 등 언어 버튼을 누르면 `state.repos.filter()`로 해당 언어 카드만 보여줍니다 ([`js/main.js`](js/main.js#L100-L123)).
- **스크롤·애니메이션 기준**: 헤더 배경 변경 `60px`, 맨 위로 버튼 `300px`, `IntersectionObserver` `threshold: 0.2`.

---

## 실행 화면

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱](screenshots/desktop.png) | ![모바일](screenshots/mobile.png) | ![다크 모드](screenshots/dark.png) |
