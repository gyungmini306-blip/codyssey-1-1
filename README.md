# 박경민 자기소개 웹페이지

- **배포 사이트**: https://gyungmini306-blip.github.io/codyssey-1-1/
- **폴더 구조**: `index.html`, `css/style.css`, `js/main.js`, `images/`, `screenshots/`

## 한 줄 소개
외부 도구 없이 **HTML(뼈대) · CSS(디자인) · JavaScript(동작)** 3개 파일만으로 만든 자기소개 페이지입니다.
파일을 3개로 나눈 이유는 **뼈대·디자인·동작을 따로 고치기 편하기 때문**입니다.

---

## 핵심 개념 정리 (Q1 ~ Q6)

### Q1. 시맨틱 태그는 왜 썼나요?
- **한 줄 답**: 빈 상자(`div`)만 쓰면 구조를 몰라서, 역할 이름을 붙여줬습니다.
- 상단 메뉴는 `<header>`·`<nav>`, 본문은 `<main>`·`<section>`, 프로젝트 카드 한 장씩은 `<article>`, 맨 아래는 `<footer>`로 나눴습니다 ([`index.html`](index.html#L13-L91)).
- 사진 설명(`alt`)과 입력칸 이름(`label`)도 같이 넣었습니다.

![시맨틱 태그 구조도](images/semantic-layout.svg)

### Q2. Flexbox, Grid, CSS 변수, 모바일 퍼스트는 왜 썼나요?
- **Flexbox (한 줄 정렬)**: 상단 메뉴와 필터 버튼을 가로 한 줄로 놓을 때 썼습니다.
- **Grid (바둑판 배치)**: 프로젝트 카드를 화면 크기에 맞춰 1열~4열로 자동 배치할 때 썼습니다 ([`css/style.css`](css/style.css#L56-L112)).
- **CSS 변수(`:root`)**: 색깔·글꼴을 한곳에 모아둬서, 값 하나만 바꾸면 전체 색과 다크 모드가 한 번에 바뀝니다 ([`css/style.css`](css/style.css#L1-L17)).
- **모바일 퍼스트**: 작은 폰 화면부터 단순하게 만들고, `768px`(태블릿)·`1024px`(PC)처럼 커질 때만 스타일을 더해 코드가 깔끔하고 빠릅니다 ([`css/style.css`](css/style.css#L175-L200)).

![Flexbox와 Grid 비교](images/flex-vs-grid.svg)

### Q3. 버튼 클릭은 어떻게 연결했나요? (`querySelector` · `addEventListener`)
- **한 줄 답**: `querySelector`로 버튼을 찾고, `addEventListener`로 클릭 동작을 붙였습니다 ([`js/main.js`](js/main.js#L40-L54)).
- **HTML `onclick` 대신 `addEventListener`를 쓴 이유**: HTML과 JS를 따로 관리할 수 있고, 버튼 하나에 여러 동작을 겹치지 않게 붙일 수 있어서입니다.

### Q4. 화살표 함수, 구조분해, `filter`, `map`은 어디에 썼나요?
- **화살표 함수 · 구조분해**: 함수를 짧게 쓰고, GitHub 데이터에서 이름·설명·언어만 쏙 꺼내 썼습니다.
- **`filter` (골라내기)**: `Python` 버튼을 누르면 Python 프로젝트만 남깁니다.
- **`map` (바꾸기)**: 골라낸 저장소 하나를 카드 한 장씩 바꿔 화면에 그립니다 ([`js/main.js`](js/main.js#L87-L106)).

![DOM 이벤트와 filter/map 흐름](images/js-dom-es6.svg)

### Q5. GitHub 데이터는 어떻게 불러오고 예외 처리했나요? (`fetch` · `async/await`)
- **한 줄 답**: 데이터를 기다리는 동안 화면이 멈추지 않게 `fetch` + `async/await`로 불러오고, `try/catch`로 오류를 잡았습니다 ([`js/main.js`](js/main.js#L133-L164)).
- 상황에 따라 4가지 화면을 보여줍니다.

| 1. 로딩 중 | 2. 성공 (필터 + 카드) |
| --- | --- |
| ![로딩 중 화면](screenshots/state-loading.png) | ![성공 화면](screenshots/state-success.png) |

| 3. 빈 화면 (0개) | 4. 에러 + 다시 시도 버튼 |
| --- | --- |
| ![빈 화면](screenshots/state-empty.png) | ![에러 화면](screenshots/state-error.png) |

**콘솔 시연 (`F12` → `Console` 탭에 복사·붙여넣기)**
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
- **한 줄 답**: 스위치 누르기(이벤트) → ON/OFF 바뀜(상태) → 불 켜짐(화면) 순서입니다.
- **`state` 객체를 쓴 이유**: 변수를 여기저기 흩어 놓으면 헷갈리고 값이 꼬여서, 테마·메뉴·언어·목록 상태를 `state` 한곳에 모아 관리했습니다 ([`js/main.js`](js/main.js#L1-L8)).
- 상태가 바뀌면 화면을 다시 그리는 이 구조가 React의 기초입니다.

```mermaid
flowchart LR
    E["1. 클릭 · 입력 (이벤트)"] --> S["2. state 값 변경 (상태)"]
    S --> D["3. 화면 다시 그리기 (DOM)"]
```

---

## 보너스 & 기준값
- **보너스 (언어별 프로젝트 필터링)**: 언어 버튼을 누르면 `filter`로 해당 언어 카드만 보여줍니다.
- **스크롤 기준**: 헤더 색 변경 `60px`, 맨 위로 버튼 `300px`, 등장 애니메이션 `20% (0.2)`.

## 실행 화면
| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱](screenshots/desktop.png) | ![모바일](screenshots/mobile.png) | ![다크 모드](screenshots/dark.png) |
