// ===== 1. 다크 모드 =====
// 이벤트(클릭) → 상태(theme) 변경 → 화면(data-theme) 변경
const themeBtn = document.querySelector(".theme-btn"); // 버튼 찾기

// [보너스] 저장된 값이 없으면 운영체제의 다크 모드 설정을 따름
const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
let theme = systemDark ? "dark" : "light";

try {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    theme = savedTheme;
  }
} catch {
  // 저장소를 읽을 수 없으면 시스템 설정을 그대로 사용
}

// 상태(theme)를 화면에 반영하는 함수
const renderTheme = () => {
  document.documentElement.setAttribute("data-theme", theme);
  themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
};

themeBtn.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark"; // 상태 바꾸기
  renderTheme();
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // 저장이 차단돼도 현재 페이지에서는 테마를 바꿀 수 있음
  }
});

renderTheme(); // 처음 열 때 한 번 적용


// ===== 2. 햄버거 메뉴 =====
const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".menu");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("active"); // 있으면 빼고, 없으면 붙임
});

// 메뉴 링크를 누르면 메뉴를 닫음
document.querySelectorAll(".menu a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("active");
  });
});


// ===== 3. 스크롤: 네비게이션 배경(60px), 맨 위로 버튼(300px) =====
const header = document.querySelector("header");
const topBtn = document.querySelector(".top-btn");

// 스크롤할 때마다 위치(scrollY)를 확인
window.addEventListener("scroll", () => {
  if (window.scrollY >= 60) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

  if (window.scrollY >= 300) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


// ===== 4. 스크롤 애니메이션 (Intersection Observer, threshold 0.2) =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible"); // 보이면 나타나게
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".fade").forEach((el) => observer.observe(el)); // 관찰 시작


// ===== 5. GitHub 프로젝트 =====
// 이벤트(페이지 로드/재시도) → 상태(loading/success/empty/error) → 화면 변경
const statusText = document.querySelector(".status");
const cards = document.querySelector(".cards");
const retryBtn = document.querySelector(".retry-btn");
const githubUser = "gyungmini306-blip";

// 상태(state)에 맞게 Projects 화면을 그리는 함수
const renderProjects = (state, repos = []) => {
  cards.innerHTML = ""; // 이전 카드 지우기
  retryBtn.classList.remove("show");

  if (state === "loading") {
    statusText.textContent = "로딩 중...";
  } else if (state === "error") {
    statusText.textContent = "프로젝트를 불러올 수 없습니다.";
    retryBtn.classList.add("show");
  } else if (state === "empty") {
    statusText.textContent = "표시할 프로젝트가 없습니다.";
  } else {
    statusText.textContent = "";
    // 저장소마다 카드 하나를 만들고, 이름과 설명은 글자로만 표시
    const projectCards = repos.map(({ name, description }) => {
      const card = document.createElement("article");
      card.className = "card";
      // 링크는 내 GitHub 주소와 저장소 이름으로만 만든다.
      const url = `https://github.com/${githubUser}/${encodeURIComponent(name)}`;
      card.innerHTML = `<h3><a href="${url}"></a></h3><p></p>`;
      card.querySelector("a").textContent = name;
      card.querySelector("p").textContent = description || "설명 없음";
      return card;
    });
    cards.append(...projectCards);
  }
};

// async/await: 응답이 올 때까지 기다렸다가 다음 줄 실행
const loadProjects = async () => {
  renderProjects("loading");

  try {
    const res = await fetch(`https://api.github.com/users/${githubUser}/repos`);
    if (!res.ok) throw new Error(res.status); // 403(요청 제한) 등도 에러로 처리

    const repos = await res.json(); // 응답을 배열로 변환
    renderProjects(repos.length === 0 ? "empty" : "success", repos);
  } catch (error) { // 네트워크 오류, 403 등
    renderProjects("error");
  }
};

retryBtn.addEventListener("click", loadProjects);
loadProjects();


// ===== 6. 문의 폼 유효성 검사 =====
// 이벤트(입력/제출) → 상태(에러 메시지) 변경 → 화면(에러 표시/숨김)
const form = document.querySelector("form");
const success = document.querySelector(".success");
const fields = ["name", "email", "message"];
// 브라우저의 이메일 검사에 더해 도메인에 점이 있는지 확인
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 한 칸을 검사하고, 통과하면 true를 돌려줌
const validate = (id) => {
  const field = document.querySelector(`#${id}`);
  const value = field.value.trim();
  let error = "";

  if (value === "") {
    error = "필수 입력입니다.";
  } else if (id === "email" && (field.validity.typeMismatch || !emailPattern.test(value))) {
    error = "이메일 형식이 올바르지 않습니다.";
  }

  field.setAttribute("aria-invalid", String(error !== ""));
  document.querySelector(`#${id}-error`).textContent = error;
  return error === "";
};

// 입력할 때마다 해당 칸 검사
fields.forEach((id) => {
  document.querySelector(`#${id}`).addEventListener("input", () => {
    success.textContent = "";
    validate(id);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault(); // 새로고침(기본 동작) 막기

  const results = fields.map(validate); // 세 칸 모두 검사
  const firstError = results.indexOf(false);
  if (firstError !== -1) {
    success.textContent = "";
    document.querySelector(`#${fields[firstError]}`).focus();
    return;
  }

  success.textContent = "입력한 내용을 확인했습니다.";
  form.reset(); // 입력칸 비우기
});
