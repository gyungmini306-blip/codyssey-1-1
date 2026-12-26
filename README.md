# 박경민 자기소개 웹페이지

- **배포 사이트**: https://gyungmini306-blip.github.io/codyssey-1-1/
- **사용 기술**: 순수 HTML, CSS, JavaScript (외부 라이브러리 미사용)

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

![시맨틱 태그 구조도](images/semantic-layout.svg)

**Q2. Flexbox와 Grid는 뭐가 다르고 언제 쓰나요?**
- 💡 **쉽게 말해**: **Flexbox는 기차 한 줄(가로/세로 한 방향)**, **Grid는 달력·바둑판(가로+세로 동시에)**입니다.
- 한 줄로 나란히 놓는 상단 메뉴·필터 버튼은 **Flexbox**, 화면 크기에 따라 줄 수가 바뀌는 프로젝트 카드 목록은 **Grid**를 썼습니다 ([`css/style.css`](css/style.css#L56-L112)).

![Flexbox와 Grid 비교](images/flex-vs-grid.svg)

**Q3. `querySelector` + `addEventListener`와 Q4. `filter` · `map`은 뭔가요?**
- 💡 **쉽게 말해**: `querySelector`는 **버튼을 손가락으로 짚는 것**, `addEventListener`는 **"눌리면 메뉴를 열어!"라고 약속**하는 것입니다 ([`js/main.js`](js/main.js#L31-L45)).
- 💡 **`filter`는 체로 원하는 것만 거르기**(예: Python 프로젝트만 추출), **`map`은 같은 모양 카드로 하나씩 포장하기**입니다. 화살표 함수와 구조분해(`{ name, description, language }`)로 코드를 짧게 썼습니다 ([`js/main.js`](js/main.js#L80-L98)).

![DOM 이벤트와 filter/map 흐름](images/js-dom-es6.svg)

**Q5. `fetch` + `async/await`(비동기)로 GitHub 데이터를 왜 그렇게 불러오나요?**
- 💡 **쉽게 말해**: **배달을 시켜두고 음식이 올 때까지 멈춰 있지 않고 폰을 계속 쓰는 것**과 같습니다.
- GitHub에서 목록을 기다리는 동안 화면이 멈추지 않게 `async/await`로 요청하고, 결과에 따라 **로딩 중 / 성공 / 빈 화면 / 실패(다시 시도 버튼)** 4가지 화면을 보여줍니다 ([`js/main.js`](js/main.js#L126-L155)).

```mermaid
flowchart TD
    A["페이지 로드 / 다시 시도 클릭"] --> B["로딩 중..."]
    B --> C{"GitHub API 응답"}
    C -- "성공 (데이터 있음)" --> D["언어 버튼 생성 + 카드 렌더링"]
    D --> E["언어 버튼 클릭 (보너스)"]
    E --> F["allRepos.filter()로 해당 언어 카드만 표시"]
    C -- "성공 (0개)" --> G["표시할 프로젝트가 없습니다"]
    C -- "실패 (403 등)" --> H["에러 문구 + 다시 시도 버튼"]
    H --> A
```

**Q6. 이벤트 → 상태 변경 → DOM 업데이트 흐름(React의 기초)은 뭔가요?**
- 💡 **쉽게 말해**: **전등 스위치 누르기(이벤트) → 켜짐/꺼짐 상태 바뀜(상태) → 불이 켜짐(화면 변화)** 순서입니다.
- 다크 모드·언어 필터·API 상태·문의 폼 모두 상태 값을 먼저 바꾸고 그에 맞춰 화면을 다시 그리도록 만들었습니다 ([`js/main.js`](js/main.js#L1-L29), [`L93-L116`](js/main.js#L93-L116)).

```mermaid
flowchart LR
    E["1. 사용자 행동 (클릭 · 입력 · 로드)"] --> S["2. 상태 변경 (테마 · 선택 언어 · API 상태)"]
    S --> D["3. 화면 업데이트 (DOM 다시 그리기)"]
```

---

## 보너스 및 기준값

- **보너스 (언어별 프로젝트 필터링)**: `Python`, `JavaScript` 등 언어 버튼을 누르면 `allRepos.filter()`로 해당 언어 카드만 보여줍니다 ([`js/main.js`](js/main.js#L93-L116)).
- **스크롤·애니메이션 기준**: 헤더 배경 변경 `60px`, 맨 위로 버튼 `300px`, `IntersectionObserver` `threshold: 0.2`.

---

## 실행 화면

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱](screenshots/desktop.png) | ![모바일](screenshots/mobile.png) | ![다크 모드](screenshots/dark.png) |
