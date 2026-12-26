# 박경민 자기소개 웹페이지

- **배포 사이트**: https://gyungmini306-blip.github.io/codyssey-1-1/
- **사용 기술**: 순수 HTML, CSS, JavaScript (외부 라이브러리 미사용)
- **폴더 구조**: `index.html`, `css/style.css`, `js/main.js`, `images/`, `screenshots/`

## 과제 소개
외부 도구 없이 웹의 기본 3요소인 **HTML(뼈대) · CSS(디자인) · JavaScript(동작)**만으로 만든 반응형 자기소개 페이지입니다.
세 파일은 서로 역할을 나눠 보완하는 관계입니다. 파일로 분리해 두어야 한쪽을 고쳐도 다른 코드가 꼬이지 않고 관리·재사용하기 쉽습니다.

![웹페이지 3요소와 핵심 기능 한눈에 보기](images/overview-map.svg)

---

## 핵심 개념 정리 (Q1 ~ Q6)

### Q1. 시맨틱 태그는 왜 썼고, 어떻게 나눴나요?
- **핵심**: 아무 의미 없는 빈 상자(`div`)만 쓰면 구조를 알기 어려워서, **역할 이름표**가 붙은 시맨틱 태그를 썼습니다.
- **우리 페이지 구조** ([`index.html`](index.html#L13-L91)):
  - 상단 메뉴는 `<header>`와 `<nav>`, 핵심 본문은 `<main>` 안의 `<section>`(Hero·About·Skills·Projects·Contact)으로 나눴습니다.
  - GitHub 프로젝트 카드 한 장씩은 독립된 항목이라 `<article>`로 만들고, 맨 아래는 `<footer>`로 구성했습니다.
- 화면 읽기 도구(접근성)를 위해 이미지 설명(`alt`), 입력칸 이름표(`label`), 버튼 상태 안내(`aria`)도 함께 적용했습니다.

![시맨틱 태그 구조도](images/semantic-layout.svg)

### Q2. Flexbox · Grid, CSS 변수(`:root`), 모바일 퍼스트는 왜 썼나요?
- **Flexbox vs Grid** ([`css/style.css`](css/style.css#L56-L112)):
  - **Flexbox (1차원 · 한 줄 정렬)**: 상단 메뉴(`nav`)와 언어 필터 버튼처럼 요소를 한 줄로 나란히 놓을 때 썼습니다.
  - **Grid (2차원 · 바둑판 배치)**: 프로젝트 카드(`.cards`)가 화면 폭에 맞춰 1열~4열로 자동 조절되도록 썼습니다.
- **CSS 변수(`:root`) 이점** ([`css/style.css`](css/style.css#L1-L17)):
  - 색상·글꼴·간격을 `:root` 한곳에 모아둬서 값 하나만 바꿔도 전체 디자인이 통일됩니다.
  - 다크 모드에서도 `[data-theme="dark"]`에서 변수 값만 교체해 테마를 쉽게 전환했습니다.
- **모바일 퍼스트 이유** ([`css/style.css`](css/style.css#L175-L200)):
  - 작은 모바일 화면에서 꼭 필요한 구조부터 단순하게 먼저 만들고, `768px`(태블릿: 햄버거 숨기고 가로 메뉴 표시)·`1024px`(PC: 본문 최대 폭 `960px` 고정)처럼 커질 때만 스타일을 덧붙여 불필요한 덮어쓰기를 줄이고 성능을 높였습니다.

![Flexbox와 Grid 비교](images/flex-vs-grid.svg)

### Q3. 요소를 찾고 이벤트를 연결하는 흐름과 `addEventListener`를 쓴 이유는?
- **핵심**: `querySelector`로 HTML 버튼·메뉴를 찾고, `addEventListener`로 클릭·입력·스크롤 동작을 연결했습니다 ([`js/main.js`](js/main.js#L40-L54)).
  - 예: 모바일 ☰ 버튼을 찾아 클릭 이벤트를 걸고, 누를 때마다 `active` 클래스를 붙였다 떼서 메뉴를 열거나 닫습니다.
- **HTML `onclick` 대신 `addEventListener`를 쓴 이유**:
  - HTML(구조)과 JS(동작)를 분리해 관리하기 쉽습니다.
  - `onclick`은 한 번에 하나만 걸려 덮어씌워지지만, `addEventListener`는 같은 버튼에 여러 동작을 안전하게 붙이고 중복 실행도 제어할 수 있습니다.

### Q4. 화살표 함수, 구조분해, `filter`, `map`은 어디에 썼나요?
- **화살표 함수 & 구조분해**: 함수를 짧게 작성하고, GitHub 저장소 데이터에서 필요한 `name`, `description`, `language` 3개만 바로 꺼내 썼습니다.
- **`filter` → `map` → 화면 출력 순서** ([`js/main.js`](js/main.js#L87-L106)):
  1. **`filter` (골라내기)**: `Python` 버튼을 누르면 전체 목록에서 Python 저장소만 걸러냅니다. (문의 폼에서 틀린 칸을 골라낼 때도 사용)
  2. **`map` (바꾸기)**: 걸러낸 저장소 하나를 `<article>` 카드 한 장씩 변환해 화면에 그려줍니다.

![DOM 이벤트와 filter/map 흐름](images/js-dom-es6.svg)

### Q5. `fetch` + `async/await`로 GitHub 데이터는 어떻게 불러오고 예외 처리했나요?
- **핵심**: GitHub 서버에서 목록을 받아오는 동안 화면이 멈추지 않게 **`fetch` + `async/await` 비동기**로 요청했습니다. (배달을 시켜두고 기다리는 동안 폰을 계속 쓰는 것과 같습니다.)
- `try/catch`와 응답 확인(`!res.ok`)으로 인터넷 끊김이나 403 요청 제한까지 잡아 아래 **4가지 상태 화면**으로 보여줍니다 ([`js/main.js`](js/main.js#L133-L164)).

| 1. 로딩 중 | 2. 성공 (필터 + 카드) |
| --- | --- |
| ![로딩 중 화면](screenshots/state-loading.png) | ![성공 화면](screenshots/state-success.png) |

| 3. 빈 화면 (0개) | 4. 에러 + 다시 시도 버튼 |
| --- | --- |
| ![빈 화면](screenshots/state-empty.png) | ![에러 화면](screenshots/state-error.png) |

**실제 화면 시연 (크롬 `F12` → `Console` 탭에 복사·붙여넣기)**
```js
renderProjects("loading")
```
```js
renderProjects("empty")
```
```js
renderProjects("error")
```
*(복구는 화면에 뜬 **다시 시도** 버튼 클릭)*

```mermaid
flowchart TD
    A["페이지 로드 / 다시 시도"] --> B["로딩 중..."]
    B --> C{"GitHub 응답"}
    C -- "성공 (1개 이상)" --> D["언어 버튼 + 카드 표시"]
    D --> E["언어 클릭 → filter()로 카드 필터링"]
    C -- "성공 (0개)" --> F["표시할 프로젝트가 없습니다"]
    C -- "실패 (403 등)" --> G["에러 문구 + 다시 시도 버튼"]
    G --> A
```

### Q6. 이벤트 → 상태 변경 → 화면 변화와 `state` 객체를 쓴 이유는?
- **핵심**: 전등 스위치를 누르면(이벤트) ON/OFF가 바뀌고(상태) 불이 켜지는 것(화면 업데이트)과 같은 흐름입니다.
- **개별 변수 대신 `state` 객체를 쓴 이유**:
  - 변수를 여기저기 흩어 놓으면 지금 화면 상태를 한눈에 파악하기 어렵고 값이 꼬이기 쉽습니다.
  - 그래서 테마, 메뉴 열림 여부, 저장소 목록, 선택 언어, 요청 상태를 **중앙 `state` 객체 한곳에 모아 관리**했습니다 ([`js/main.js`](js/main.js#L1-L8)).
- 상태가 바뀌면 화면을 다시 그리는 이 구조가 나중에 배울 **React의 상태-렌더링 원리**의 기초입니다.

| 기능 | 사용자 행동(이벤트) | 중앙 `state` 변경 | 화면 변화 |
| --- | --- | --- | --- |
| 다크 모드 | 테마 버튼 클릭 | 테마 변경 + `localStorage` 저장 | 밝은/어두운 테마 전환 |
| 모바일 메뉴 | ☰ 버튼 클릭 | 메뉴 열림 여부 전환 | 모바일 메뉴 열기/닫기 |
| GitHub API | 페이지 열기 / 재시도 | 요청 상태·저장소 목록 갱신 | 문구·재시도 버튼·카드 교체 |
| 언어 필터 | 언어 버튼 클릭 | 선택 언어 변경 | 해당 언어 카드만 다시 표시 |

```mermaid
flowchart LR
    E["1. 클릭 · 입력 (이벤트)"] --> S["2. state 값 변경 (상태)"]
    S --> D["3. 화면 다시 그리기 (DOM)"]
```

---

## 보너스 & 스크롤 기준값
- **보너스 (언어별 프로젝트 필터링)**: 언어 버튼을 누르면 `filter`로 해당 언어 카드만 보여줍니다 ([`js/main.js`](js/main.js#L100-L123)).
- **스크롤 기준**: 헤더 색 변경 `60px`, 맨 위로 버튼 `300px`, 등장 애니메이션 `20% (0.2)`.

## 실행 화면
| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱](screenshots/desktop.png) | ![모바일](screenshots/mobile.png) | ![다크 모드](screenshots/dark.png) |
