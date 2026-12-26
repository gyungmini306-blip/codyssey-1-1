# 박경민 자기소개 웹페이지

- **배포 사이트**: https://gyungmini306-blip.github.io/codyssey-1-1/
- **사용 기술**: 순수 HTML, CSS, JavaScript (외부 라이브러리 미사용)

## 과제 소개
외부 라이브러리 없이 순수 HTML·CSS·JavaScript만으로 만든 **반응형 자기소개 포트폴리오 웹사이트**입니다.
Hero·About·Skills·Projects·Contact·Footer 6개 섹션으로 구성되어 있으며, **다크 모드(`localStorage` 유지), 햄버거 메뉴, 부드러운 스크롤, 스크롤 애니메이션, 문의 폼 유효성 검사**가 동작합니다.
또한 **GitHub API**로 내 공개 저장소를 불러와 카드로 보여주고(로딩·성공·빈·에러 상태 처리), 보너스로 **언어별 프로젝트 필터링** 기능을 구현해 GitHub Pages로 배포했습니다.

---

## 한눈에 보는 동작 구조

### 1) 화면 업데이트 원리 (이벤트 → 상태 → DOM)
```mermaid
flowchart LR
    E["1. 사용자 이벤트 (클릭 · 입력 · 로드)"] --> S["2. 상태 변경 (theme · selectedLang · API상태)"]
    S --> D["3. DOM 업데이트 (화면 다시 그리기)"]
```

### 2) GitHub API 상태 처리 & 언어별 필터링 (보너스)
```mermaid
flowchart TD
    A["페이지 로드 / 다시 시도 클릭"] --> B["로딩 중..."]
    B --> C{"GitHub API 응답"}
    C -- "성공 (데이터 있음)" --> D["언어 버튼 생성 + 카드 렌더링"]
    D --> E["언어 버튼 클릭"]
    E --> F["allRepos.filter()로 해당 언어 카드만 표시"]
    C -- "성공 (0개)" --> G["표시할 프로젝트가 없습니다"]
    C -- "실패 (403 등)" --> H["에러 문구 + 다시 시도 버튼"]
    H --> A
```

---

## 핵심 개념 한눈에 알아보기 (과제 목표 Q&A)

**Q1. 시맨틱 태그를 왜 썼고, 어떤 기준으로 설계했나요?**
- `div`만 쓰면 구조를 알기 어려워서, 역할에 따라 `<header>`·`<nav>`(메뉴), `<main>`·`<section>`(본문 영역), `<article>`(프로젝트 카드), `<footer>`(하단)로 나눴습니다 ([`index.html`](index.html#L13-L91)).

**Q2. Flexbox와 Grid의 차이와 선택 기준은?**
- 한 줄 정렬(1차원)인 상단 메뉴와 필터 버튼에는 **Flexbox**, 화면 폭에 따라 열 개수가 바뀌는(2차원) 프로젝트 카드에는 **Grid(`auto-fit`, `minmax`)**를 썼습니다 ([`css/style.css`](css/style.css#L56-L112)).

**Q3. `querySelector`와 `addEventListener` 연결 흐름은?**
- `querySelector`로 버튼·메뉴 같은 요소를 찾고, `addEventListener`로 클릭 시 `classList.toggle("active")`가 실행되게 연결했습니다 ([`js/main.js`](js/main.js#L31-L45)).

**Q4. 화살표 함수, 구조분해 할당, `map`/`filter`는 왜·어디에 썼나요?**
- 코드를 간결하게 쓰려고 화살표 함수와 구조분해(`{ name, description, language }`)를 썼고, `map`으로 저장소를 카드로 변환하며 `filter`로 언어별 필터링과 폼 오류 검사에 활용했습니다 ([`js/main.js`](js/main.js#L80-L98), [`L194`](js/main.js#L194)).

**Q5. `fetch` + `async/await`와 상태별 UI는 어떻게 처리했나요?**
- 화면이 멈추지 않게 `async/await`로 GitHub API를 호출하고, `try/catch`와 `res.ok` 검사로 **로딩 중 / 성공 / 빈 데이터 / 에러(403 포함 + 다시 시도 버튼)** 4가지 상태를 구분해 표시합니다 ([`js/main.js`](js/main.js#L126-L155)).

**Q6. 이벤트 → 상태 변경 → DOM 업데이트 흐름(React 기초)은?**
- 위 그림처럼 버튼 클릭(이벤트) → 상태 값 변경(`theme`, `selectedLang`, API 상태 등) → 화면 재렌더링(DOM 업데이트) 순서로 동작합니다 ([`js/main.js`](js/main.js#L1-L29), [`L93-L116`](js/main.js#L93-L116)).

---

## 보너스 및 기준값

- **보너스 (언어별 프로젝트 필터링)**: 저장소 언어 버튼을 클릭하면 `allRepos.filter()`로 해당 언어 카드만 표시합니다 ([`js/main.js`](js/main.js#L93-L116)).
- **스크롤·애니메이션 기준**: 헤더 배경 변경 `60px`, 맨 위로 버튼 `300px`, `IntersectionObserver` `threshold: 0.2`.

---

## 실행 화면

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱](screenshots/desktop.png) | ![모바일](screenshots/mobile.png) | ![다크 모드](screenshots/dark.png) |
