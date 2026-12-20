# 박경민 자기소개 웹페이지

순수 HTML, CSS, JavaScript로 만든 반응형 자기소개 페이지입니다.

- 배포 URL: https://gyungmini306-blip.github.io/codyssey-1-1/
- 사용 기술: HTML, CSS, JavaScript (외부 라이브러리 없음), GitHub API, GitHub Pages
- 보너스: 시스템 다크 모드 감지

## 폴더 구조

```
index.html     메인 페이지
css/style.css  스타일
js/main.js     기능
images/        프로필 이미지
screenshots/   화면 캡처
```

## 기능과 기준값

| 기능 | 내용 |
| --- | --- |
| 햄버거 메뉴 | 768px 미만에서 ☰ 클릭 시 메뉴 열기/닫기 |
| 부드러운 스크롤 | 메뉴 클릭 시 해당 섹션으로 부드럽게 이동 |
| 네비게이션 배경 | **60px** 이상 스크롤하면 배경색 변경 |
| 맨 위로 버튼 | **300px** 이상 스크롤하면 표시 |
| 스크롤 애니메이션 | 섹션이 **20%(threshold 0.2)** 보이면 나타남 |
| 다크 모드 | 버튼으로 전환, localStorage에 저장 |
| 프로젝트 | GitHub API로 저장소 카드 표시 (로딩/성공/빈/에러) |
| 문의 폼 | 빈칸과 이메일 형식을 검사하고 첫 오류로 이동합니다. 확인 후에는 입력란을 비우며 실제 메시지는 전송하지 않습니다. |

## 핵심 개념

**1. 시맨틱 태그**
`header`, `nav`, `main`, `section`, `article`, `footer`처럼 이름만 봐도 역할을 알 수 있는 태그입니다.
구조: 위(header/nav), 본문(main 안에 주제별 section), 아래(footer). 프로젝트 카드는 `article`입니다.

**2. Flexbox vs Grid**
- Flexbox: 한 줄 정렬. 네비게이션(로고 왼쪽, 메뉴 오른쪽)에 사용했습니다.
- Grid: 바둑판 배치. 프로젝트 카드에 사용했습니다. `repeat(auto-fit, minmax(220px, 1fr))`로 화면 폭에 맞춰 칸 수가 바뀝니다.

**3. querySelector + addEventListener**
요소를 찾고(`querySelector`), 이벤트를 연결하고(`addEventListener`), 이벤트가 생기면 함수를 실행합니다.
```js
hamburger.addEventListener("click", () => {
  menu.classList.toggle("active");
});
```

**4. ES6 문법**
- 화살표 함수: `() => {}` 함수를 짧게 쓰는 문법
- 구조분해 할당: `({ name, description })` 객체에서 필요한 값만 꺼내기
- map: 배열의 각 값을 바꿔 새 배열 만들기 (저장소 데이터 → 카드 HTML)
- 템플릿 리터럴: `` `<h3>${name}</h3>` `` 문자열 안에 값 넣기

**5. fetch + async/await**
`fetch`로 서버에 데이터를 요청하고, `await`로 응답을 기다립니다. 실패하면 `try/catch`의 `catch`로 갑니다.
| 상태 | 화면 |
| --- | --- |
| loading | "로딩 중..." |
| success | 저장소 카드 |
| empty | "표시할 프로젝트가 없습니다." |
| error | "프로젝트를 불러올 수 없습니다." + 다시 시도 버튼 (403 포함) |

**6. 이벤트 → 상태 → 화면**
| 이벤트 | 상태 변경 | 화면 변경 |
| --- | --- | --- |
| 다크 모드 버튼 클릭 | `theme` 값 변경 | `renderTheme()`이 색 변경 |
| 페이지 로드 / 재시도 클릭 | loading → success/empty/error | `renderProjects()`가 목록 변경 |
| 폼 입력 / 제출 | 에러 메시지 값 변경 | 에러 표시/숨김 |

React의 "상태가 바뀌면 화면을 다시 그린다"를 직접 함수로 구현한 것입니다.

## 보너스: 시스템 다크 모드 감지

```js
const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
let theme = systemDark ? "dark" : "light";
```
처음에는 운영체제 설정을 따릅니다. 저장된 값이 `dark`나 `light`이면 그 값을 우선합니다. 브라우저가 저장을 차단해도 현재 페이지에서 테마를 바꿀 수 있습니다.

## 화면

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱](screenshots/desktop.png) | ![모바일](screenshots/mobile.png) | ![다크 모드](screenshots/dark.png) |
