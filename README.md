# 박경민 자기소개 웹페이지

코디세이 **「나를 소개하는 웹페이지 처음부터 만들기」** 과제입니다.
외부 라이브러리 없이 **순수 HTML·CSS·JavaScript**만으로 반응형 포트폴리오 페이지를 만들었습니다.
"사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 것을 목표로 했습니다.

- **배포 URL**: https://gyungmini306-blip.github.io/codyssey-1-1/
- **저장소 URL**: https://github.com/gyungmini306-blip/codyssey-1-1
- **보너스 과제**: 시스템 다크 모드 감지 (`prefers-color-scheme`)

---

## 1. 사용 기술

| 구분 | 내용 |
| --- | --- |
| HTML5 | 시맨틱 태그(`header`, `nav`, `main`, `section`, `article`, `footer`), 폼 `label`–`id` 연결 |
| CSS3 | CSS 변수(`:root`, `[data-theme="dark"]`), Flexbox, Grid(`auto-fit` + `minmax`), 미디어 쿼리, `transition`, `@keyframes` |
| JavaScript (ES6+) | `const`/`let`, 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map`/`forEach`/`find`, `fetch` + `async/await`, `try/catch` |
| 브라우저 API | `querySelector`, `addEventListener`, `classList`, `localStorage`, `IntersectionObserver`, `matchMedia` |
| 외부 API | GitHub REST API `https://api.github.com/users/gyungmini306-blip/repos` |
| 개발·배포 | VS Code + Live Server, GitHub Pages |

라이브러리·프레임워크(React, jQuery, Bootstrap, Tailwind 등)는 사용하지 않았습니다.

## 2. 실행 방법

1. 저장소를 내려받아 VS Code로 폴더를 엽니다.
2. 확장 프로그램 **Live Server**를 설치합니다. (`.vscode/extensions.json`에 추천 확장으로 등록되어 있습니다.)
3. `index.html`을 우클릭해 **Open with Live Server**를 선택합니다.

설치할 패키지나 빌드 과정은 없습니다.

## 3. 폴더 구조

```
codyssey-1-1/
├── index.html          # 메인 페이지 (Hero, About, Skills, Projects, Contact, Footer)
├── css/
│   └── style.css       # CSS 변수, 다크 모드, 레이아웃, 반응형
├── js/
│   └── main.js         # 테마, 메뉴, 스크롤, GitHub API, 폼 검증
├── images/
│   └── profile.png     # 프로필 이미지
└── screenshots/        # 데스크톱·모바일·다크 모드 화면
```

`index.html`의 `<head>`에서 CSS는 `<link rel="stylesheet">`로, JS는 `<script src="./js/main.js" defer>`로 연결합니다.

## 4. 구현 기능과 기준값

| 기능 | 동작 | 기준값 |
| --- | --- | --- |
| 햄버거 메뉴 | 768px 미만에서 ☰ 버튼 클릭 시 `classList.toggle('active')`로 메뉴 열기/닫기 | 브레이크포인트 768px |
| 부드러운 스크롤 | 메뉴·CTA 링크 클릭 시 `event.preventDefault()` 후 `scrollIntoView({ behavior: "smooth" })` | – |
| 네비게이션 배경 변경 | 스크롤 시 `header`에 `scrolled` 클래스 추가 | **60px** 이상 (`headerChangeAt`) |
| 맨 위로 버튼 | 일정 이상 스크롤하면 나타나고, 클릭하면 맨 위로 부드럽게 이동 | **300px** 이상 (`showTopButtonAt`) |
| 스크롤 애니메이션 | `IntersectionObserver`로 소개·기술 카드가 보이면 `entered` 클래스 추가 | **threshold 0.2** (20% 보일 때) |
| 다크 모드 | 버튼 클릭 시 `data-theme` 전환, `localStorage`에 저장해 새로고침 후 유지 | 저장 키 `km-intro-theme` |
| GitHub 프로젝트 | `fetch`로 저장소 목록을 받아 카드로 렌더링, 로딩/성공/빈/에러 상태 표시 | 403·429 응답 시 요청 제한 안내 |
| 문의 폼 | 필수값·이메일 형식 검사, 입력란 아래 오류 표시, 통과 시 성공 메시지 | – |
| 반응형 | 모바일 퍼스트, 768px(태블릿)·1024px(데스크톱) 미디어 쿼리 | 768px / 1024px |

문의 폼은 연습용으로, 입력값을 외부로 보내거나 저장하지 않습니다.

---

## 5. 과제 목표별 설명

### ① 시맨틱 태그를 사용한 이유와 구조 설계 기준

시맨틱 태그는 **"이 부분이 무엇인지"를 태그 이름으로 알려 주는 HTML**입니다. `div`는 의미가 없지만 `nav`는 "메뉴", `footer`는 "하단 정보"라는 뜻을 가집니다.

- **접근성**: 화면 낭독기가 "주 메뉴", "본문"처럼 영역을 구분해 읽어 줍니다.
- **검색 엔진**: 페이지에서 중요한 본문이 어디인지 파악하기 쉽습니다.
- **가독성**: 코드를 읽는 사람도 구조를 바로 이해할 수 있습니다.

**설계 기준**: 페이지를 "모든 페이지에 반복되는 부분"과 "이 페이지만의 내용"으로 나눴습니다.

```
<header> ─ <nav>          : 어디서나 쓰는 상단 메뉴
<main>                    : 이 페이지의 핵심 내용 (한 번만 사용)
  ├ <section id="home">     Hero
  ├ <section id="about">    자기소개
  ├ <section id="skills">   기술
  ├ <section id="projects"> 프로젝트 ─ 저장소마다 <article> 카드
  └ <section id="contact">  문의 폼
<footer>                  : 저작권, 소셜 링크
```

- 제목(`h2`)이 있는 큰 주제 묶음은 `section`으로 만들었습니다.
- 프로젝트 카드는 혼자 떼어내도 의미가 통하는 독립 콘텐츠이므로 `article`로 만들었습니다.
- 메뉴의 `href="#about"`은 `id="about"`인 섹션과 연결됩니다.
- 이미지에는 `alt="박경민의 영문 이니셜 KM"`을 넣었고, 폼의 `<label for="email">`은 `<input id="email">`과 연결됩니다.

### ② Flexbox와 Grid의 차이, 언제 무엇을 쓰는가

| | Flexbox | Grid |
| --- | --- | --- |
| 방향 | **1차원** (한 줄: 가로 또는 세로) | **2차원** (행과 열을 함께) |
| 기준 | 내용(아이템) 크기에 맞춰 배치 | 먼저 칸(틀)을 정하고 아이템을 넣음 |
| 적합한 곳 | 메뉴 바, 버튼 묶음, 이미지+글 한 줄 | 카드 목록, 갤러리처럼 칸이 반복되는 배치 |

이 프로젝트에서는 다음과 같이 사용했습니다.

- **네비게이션 = Flexbox**: 로고·메뉴·버튼을 가로 한 줄에 놓습니다. 로고에 `margin-right: auto`를 주어 나머지를 오른쪽으로 밀었습니다.
  ```css
  nav { display: flex; align-items: center; }
  .brand { margin-right: auto; }
  ```
- **프로젝트·기술 카드 = Grid**: 카드 열 수를 직접 정하지 않고, 화면 너비에 맞춰 자동으로 바뀌게 했습니다.
  ```css
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); }
  ```
  카드는 최소 220px을 유지합니다. 들어갈 수 있는 만큼 열을 만들고(`auto-fit`), 남는 공간은 나눠 가집니다(`1fr`). 그래서 미디어 쿼리 없이도 모바일은 1열이 되고, 화면이 넓어질수록 열이 늘어납니다.

### ③ querySelector → addEventListener 흐름

1. **선택**: `querySelector`(하나) 또는 `querySelectorAll`(여러 개)로 CSS 선택자를 써서 요소를 찾습니다.
2. **연결**: `addEventListener("이벤트", 함수)`로 "이 일이 생기면 이 함수를 실행해"라고 등록합니다.
3. **실행**: 사용자가 행동하면 브라우저가 등록한 함수를 호출합니다.

```js
const menuButton = document.querySelector("#menu");   // 1. 선택
const menuLinks = document.querySelector("#links");

menuButton.addEventListener("click", () => {           // 2. 연결
  const isOpen = menuLinks.classList.toggle("active"); // 3. 실행: 클래스 토글
  updateMenuButton(isOpen);
});
```

HTML에 `onclick="..."`을 쓰지 않고 JS에서 연결했습니다. HTML은 구조, JS는 동작으로 역할이 분리됩니다.
`<script defer>`를 사용했기 때문에 HTML을 모두 읽은 뒤에 JS가 실행되고, `querySelector`가 요소를 찾지 못하는 문제가 생기지 않습니다.

사용한 이벤트는 `click`(버튼·링크), `submit`(폼), `scroll`(배경·맨 위로 버튼), `input`(폼 실시간 검사), `change`(화면 크기·시스템 테마 변화)입니다.

### ④ 화살표 함수, 구조분해 할당, 배열 메서드

**화살표 함수**: `function` 키워드 없이 짧게 쓰는 함수입니다. 이벤트 핸들러나 `map`/`forEach`에 넘기는 짧은 함수에 사용했습니다.
```js
fields.forEach(field => { field.addEventListener("input", () => checkField(field)); });
```

**구조분해 할당**: 객체에서 필요한 값만 꺼내 같은 이름의 변수로 만듭니다. `projects.status`처럼 반복해 쓰지 않아도 됩니다.
```js
const { status, repos, message } = projects;      // 상태 객체에서 꺼내기
function makeCard({ name, description }) { ... }  // 저장소 객체에서 필요한 값만 받기
```

**배열 메서드**: `for` 반복문 대신 **"무엇을 할지"**만 적습니다.
| 메서드 | 하는 일 | 사용한 곳 |
| --- | --- | --- |
| `map` | 배열의 각 값을 **변환**해 새 배열 생성 | 저장소 데이터 배열 → 카드(`article`) 배열 `repos.map(makeCard)` |
| `forEach` | 배열을 **순회**하며 작업 실행 | 링크·입력란마다 이벤트 연결, 관찰 대상 등록 |
| `find` | 조건에 맞는 **첫 번째** 값 찾기 | 오류가 있는 첫 입력란으로 커서 이동 |

**템플릿 리터럴**: 백틱(`` ` ``) 안에 `${}`로 값을 넣어 문자열·HTML을 만듭니다.
```js
article.innerHTML = `<h3><a></a></h3><p></p>`;
link.href = `https://github.com/${owner}/${encodeURIComponent(name)}`;
```
GitHub에서 받은 이름·설명은 `textContent`로 넣었습니다. 외부 데이터가 HTML로 해석되지 않게 하기 위해서입니다(XSS 방지).

### ⑤ fetch + async/await와 로딩·성공·실패 상태 표현

`fetch`는 서버에 데이터를 요청하는 함수입니다. 응답이 올 때까지 시간이 걸리므로 **비동기**로 동작합니다.
`async/await`를 쓰면 "응답이 올 때까지 기다렸다가 다음 줄 실행"을 위에서 아래로 읽히는 코드로 쓸 수 있습니다.

```js
async function loadProjects() {
  projects.status = "loading";  showProjects();       // ① 로딩 상태 표시
  try {
    projects.repos = await fetchRepositories();       // ② 응답 기다리기
    projects.status = projects.repos.length > 0 ? "success" : "empty";
  } catch (error) {
    projects.status = "error";                        // ③ 실패 처리
  }
  showProjects();                                     // ④ 상태에 맞게 화면 갱신
}
```

- `fetch`는 404·403 같은 HTTP 오류에서도 예외를 던지지 않습니다. 그래서 `response.ok`와 `response.status`를 직접 확인하고 `throw`합니다.
- 403·429(요청 제한)는 따로 안내합니다. 인증 없이 호출하면 시간당 60회 제한이 있기 때문입니다.
- 네트워크 끊김(`TypeError`)과 15초 시간 초과(`TimeoutError`)도 구분해 안내합니다.

| 상태 | 화면 |
| --- | --- |
| `loading` | "프로젝트를 불러오는 중…" |
| `success` | 저장소 카드 목록 + "공개 저장소 N개" |
| `empty` | "표시할 프로젝트가 없습니다." |
| `error` | "프로젝트를 불러올 수 없습니다. (이유)" + **[다시 시도]** 버튼 |

### ⑥ 이벤트 → 상태 변경 → DOM 업데이트 (React의 기초)

이 프로젝트의 모든 기능은 같은 패턴으로 만들었습니다.
**① 이벤트가 발생하면 → ② 상태(변수)만 바꾸고 → ③ 화면 그리는 함수가 상태를 보고 DOM을 바꾼다.**

| # | 이벤트 | 상태 | 화면 업데이트 |
| --- | --- | --- | --- |
| 1 | 다크 모드 버튼 `click` | `theme = "light" / "dark"` | `showTheme()` → `html`의 `data-theme` 변경 → CSS 변수가 바뀌어 전체 색 변경 |
| 2 | 페이지 로드 / [다시 시도] `click` | `projects.status = loading → success / empty / error` | `showProjects()` → 안내 문구, 카드, 재시도 버튼 갱신 |
| 3 | 폼 `input` / `submit` | `errors[field.id] = "오류 문구" 또는 ""` | `checkField()` → 입력란 아래 오류 표시/숨김, `aria-invalid` 변경 |
| 4 | 햄버거 버튼 `click` | `#links`의 `active` 클래스 | 메뉴 표시/숨김, `aria-expanded` 변경 |
| 5 | `scroll` | `window.scrollY` 값 | 헤더 `scrolled` 클래스, 맨 위로 버튼 `hidden` 변경 |

**React와의 연결**: React에서는 `const [theme, setTheme] = useState("light")`로 상태를 만들고, `setTheme`으로 상태를 바꾸면 React가 화면을 다시 그려 줍니다.
이 프로젝트에서는 그 "다시 그리기"를 `showTheme()`, `showProjects()`로 **직접** 호출했습니다.
React는 이 과정을 자동화한 것입니다.

---

## 6. 보너스 과제: 시스템 다크 모드 감지

운영체제(Windows·macOS·휴대폰)의 다크 모드 설정을 감지해 첫 테마를 정합니다.

```js
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

const savedTheme = getSavedTheme();        // localStorage 값
if (savedTheme === "dark" || savedTheme === "light") {
  theme = savedTheme;                      // 1순위: 사용자가 버튼으로 고른 테마
} else {
  theme = systemDark.matches ? "dark" : "light";  // 2순위: 운영체제 설정
}
```

- `prefers-color-scheme`은 "사용자 기기가 다크 모드인가?"를 알려 주는 미디어 쿼리입니다. JS에서는 `matchMedia`로 확인합니다.
- **우선순위**: 사용자가 직접 고른 값을 존중하기 위해, 저장된 값이 있으면 그것을 먼저 씁니다. 처음 방문했을 때만 시스템 설정을 따릅니다.
- 저장된 값이 없으면 페이지를 연 상태에서 OS 설정을 바꿔도 `change` 이벤트로 바로 따라갑니다.

**확인 방법**: 개발자 도구(F12) → `Ctrl+Shift+P` → "Emulate CSS prefers-color-scheme: dark" 실행. 또는 Application 탭에서 `km-intro-theme`을 지운 뒤 새로고침합니다.

## 7. 요구사항 체크리스트

- [x] `index.html`, `css/`, `js/`, `images/` 분리, 외부 CSS·JS 연결, Live Server 설정
- [x] 시맨틱 태그, 6개 섹션, 앵커 메뉴, 이미지 `alt`, `label for`–`id`
- [x] CSS 변수(`:root`)와 다크 모드 변수(`[data-theme="dark"]`)
- [x] 네비게이션 Flexbox, 카드 Grid(`auto-fit`, `minmax`), 모바일 퍼스트, 768px·1024px
- [x] 버튼·카드 hover + `transition`, 카드 `box-shadow`
- [x] `defer`, `const`/`let`만 사용, `onclick`·인라인 `style` 미사용
- [x] `querySelector(All)`, `textContent`/`innerHTML`, `classList.add/remove/toggle`
- [x] `click`, `submit`, `scroll`, `input` 이벤트, `event.preventDefault()`
- [x] 햄버거 메뉴, 부드러운 스크롤, 맨 위로 버튼, 네비게이션 배경, 다크 모드 저장, 스크롤 애니메이션
- [x] 폼 필수값·이메일 검증, 입력란 근처 오류, 성공 메시지
- [x] 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map`/`forEach`
- [x] `fetch` + `async/await` + `try/catch`, 로딩/성공/빈/에러(재시도) 상태, 403 처리
- [x] 상태 → 렌더링 흐름 3개 이상
- [x] GitHub Pages 배포
- [x] 보너스: 시스템 다크 모드 감지

## 8. 화면

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](screenshots/desktop.png) | ![모바일 화면](screenshots/mobile.png) | ![다크 모드 화면](screenshots/dark.png) |

## 9. 배포

GitHub Pages가 이 저장소 `main` 브랜치의 루트(`/`)를 배포합니다.
`main`에 push하면 1~2분 뒤 https://gyungmini306-blip.github.io/codyssey-1-1/ 에 반영됩니다.
