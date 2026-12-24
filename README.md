# 박경민 자기소개 웹페이지

[GitHub Pages에서 보기](https://gyungmini306-blip.github.io/codyssey-1-1/)

소개와 기술, GitHub 프로젝트를 한 페이지에 담았다. 외부 라이브러리 없이 HTML, CSS, JavaScript로 만들었다.

## 과제 목표

- HTML로 내용의 구조를 잡고 CSS로 모바일과 데스크톱에 맞게 배치한다.
- JavaScript로 **사용자 이벤트 → 상태 변경 → 화면 갱신** 과정을 구현하고 설명한다.
- GitHub API 응답에 따라 화면을 다르게 표시하고 GitHub Pages에 배포한다.

**먼저 볼 부분**은 모바일 메뉴다. 버튼을 누를 때 메뉴가 열리고 닫히는 원리를 이해한 뒤, 같은 흐름을 프로젝트 목록과 문의 폼에서 찾아보면 된다.

## 파일별 역할

| 파일 | 역할 |
| --- | --- |
| [index.html](index.html) | 상단 메뉴, 첫 화면, 소개, 기술, 프로젝트, 문의 폼, 하단 링크 |
| [css/style.css](css/style.css) | Flexbox로 메뉴 정렬, Grid로 카드 배치, CSS 변수로 테마 색상 관리 |
| [js/main.js](js/main.js) | 클릭, 스크롤, GitHub API 요청, 입력 검사 |

## 이벤트가 화면을 바꾸는 과정

| 이벤트 | 상태 변화 | 화면 결과 |
| --- | --- | --- |
| 768px 미만에서 ☰ 클릭 | 메뉴의 `active` 전환 | 메뉴 열기·닫기. 항목을 누르면 해당 영역으로 부드럽게 이동 |
| 스크롤 | 위에서 60px, 300px 도달 | 각각 상단 배경 변경, 맨 위로 버튼 표시 |
| 소개 또는 기술 영역이 20% 이상 보임 | `IntersectionObserver`의 기준값 0.2 도달 | 해당 영역이 서서히 나타남 |
| 다크 모드 클릭 | `theme` 변경 후 `localStorage`에 저장 | 색상 변경, 새로고침 후 유지 |
| 처음 열기 또는 재시도 | 로딩 후 성공·빈 목록·오류 중 하나 | 카드, 빈 목록 안내 또는 다시 시도 버튼 표시 |
| 문의 입력·제출 | 이름·이메일·메시지의 공백과 이메일 형식 검사 | 첫 오류로 이동하거나 확인 문구 표시 후 입력란 초기화 |

문의 폼은 입력 연습용이다. 실제 메시지는 전송하지 않는다.

<details>
<summary><strong>핵심 개념과 실제 코드 펼치기</strong></summary>

### 1. 클릭하면 메뉴가 열리는 이유

DOM은 브라우저가 HTML을 읽어 만든 객체 구조다. [main.js의 메뉴 코드](js/main.js#L35-L48)는 `querySelector`로 버튼과 메뉴를 찾고 `addEventListener`로 클릭을 감지한다.

```js
const setMenu = (open) => {
  menu.classList.toggle("active", open);
  hamburger.setAttribute("aria-expanded", String(open));
};
```

버튼을 누르면 `active`가 있는지 확인하고 그 반대 값을 `setMenu`에 넘긴다. `open`이 참이면 `active`가 붙어 CSS가 메뉴를 보여 준다. 다시 누르면 클래스가 빠져 메뉴가 닫힌다. `aria-expanded`는 보조 기술에 열림 상태를 알려 준다.

### 2. GitHub 저장소가 카드로 나타나는 과정

[loadProjects](js/main.js#L107-L122)는 `fetch`로 데이터를 요청한다. `async` 함수 안에서 `await`로 응답을 기다리는 동안에도 다른 버튼을 누를 수 있다.

| 요청 상태 | 화면 |
| --- | --- |
| `loading` | 로딩 안내 |
| `success` | `repos.map(createCard)`로 만든 저장소 카드 |
| `empty` | 표시할 프로젝트가 없다는 안내 |
| `error` | 오류 안내와 다시 시도 버튼 |

### 3. 문의 폼을 검사하는 과정

[제출 처리 코드](js/main.js#L154-L166)의 `event.preventDefault()`가 브라우저의 기본 제출 동작을 막는다. `validate`가 빈칸과 이메일 형식을 검사하고, `filter`로 잘못된 항목을 골라 첫 오류로 이동한다.

</details>

## 보너스 · 시스템 다크 모드 감지

처음에는 `matchMedia("(prefers-color-scheme: dark)")`로 기기 설정을 확인한다. 사용자가 직접 고른 테마가 저장돼 있으면 그 값을 우선한다.

## 동료평가 예상 질문

<details>
<summary><strong>질문 6개와 짧은 답변 펼치기</strong></summary>

1. **클릭은 어떻게 처리하나?** `querySelector`로 버튼을 찾고 `addEventListener`로 클릭할 때 실행할 함수를 연결한다.
2. **저장소가 카드로 바뀌는 과정은?** `fetch`로 요청하고 `await`로 응답을 기다린다. `map(createCard)`가 각 저장소의 이름과 설명을 카드로 바꾼다.
3. **요청이 실패하면?** 403 등은 `res.ok`로 확인한다. 네트워크 오류와 함께 `catch`에서 처리하고 재시도 버튼을 보여 준다.
4. **시맨틱 태그를 왜 쓰나?** `header`, `nav`, `main`, `section`, `article`, `footer`는 이름만 봐도 역할을 알 수 있다. 상단은 `header`와 `nav`, 본문은 `main` 안에 주제별 `section`, 프로젝트 카드는 `article`, 하단은 `footer`로 나눴다.
5. **Flexbox와 Grid는 언제 쓰나?** Flexbox는 한 방향으로 늘어놓을 때 쓴다. 메뉴는 로고를 왼쪽, 항목을 오른쪽에 두려고 Flexbox를 썼다. Grid는 행과 열로 배치할 때 쓴다. 카드는 `repeat(auto-fit, minmax(220px, 1fr))`로 화면 폭에 따라 열 수가 바뀐다.
6. **ES6 문법은 어디에 썼나?** 화살표 함수 `() => {}`로 함수를 짧게 쓴다. 구조분해 할당 `({ name, description })`으로 저장소 데이터에서 필요한 값만 꺼낸다. `map`은 저장소마다 카드를 만들고, `filter`는 검사에 실패한 입력란만 골라낸다.

</details>

**시연 순서** — 모바일 메뉴에서 프로젝트로 이동해 카드를 확인한다. 다크 모드를 바꾼 뒤 새로고침하고, 문의 폼에 틀린 이메일을 넣었다가 수정해 본다.

## 화면

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱](screenshots/desktop.png) | ![모바일](screenshots/mobile.png) | ![다크 모드](screenshots/dark.png) |
