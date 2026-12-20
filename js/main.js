// ===== 1. 다크 모드 =====
// 이벤트(클릭) → 상태(theme) 변경 → 화면(data-theme) 변경
const themeBtn = document.querySelector(".theme-btn");

// [보너스] 저장된 값이 없으면 운영체제의 다크 모드 설정을 따름
const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
let theme = localStorage.getItem("theme") || (systemDark ? "dark" : "light");

const renderTheme = () => {
  document.documentElement.setAttribute("data-theme", theme);
};

themeBtn.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", theme); // 새로고침 후에도 유지
  renderTheme();
});

renderTheme();


// ===== 2. 햄버거 메뉴 =====
const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".menu");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("active");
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
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".fade").forEach((el) => observer.observe(el));


// ===== 5. GitHub 프로젝트 =====
// 이벤트(페이지 로드/재시도) → 상태(loading/success/empty/error) → 화면 변경
const statusText = document.querySelector(".status");
const cards = document.querySelector(".cards");
const retryBtn = document.querySelector(".retry-btn");

const renderProjects = (state, repos = []) => {
  cards.innerHTML = "";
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
    // map: 저장소 데이터 → 카드 HTML, 구조분해로 필요한 값만 꺼냄
    cards.innerHTML = repos
      .map(({ name, html_url, description }) => `
        <article class="card">
          <h3><a href="${html_url}">${name}</a></h3>
          <p>${description || "설명 없음"}</p>
        </article>
      `)
      .join("");
  }
};

const loadProjects = async () => {
  renderProjects("loading");

  try {
    const res = await fetch("https://api.github.com/users/gyungmini306-blip/repos");
    if (!res.ok) throw new Error(res.status); // 403(요청 제한) 등도 에러로 처리

    const repos = await res.json();
    renderProjects(repos.length === 0 ? "empty" : "success", repos);
  } catch (error) {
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

const validate = (id) => {
  const value = document.querySelector(`#${id}`).value.trim();
  let error = "";

  if (value === "") {
    error = "필수 입력입니다.";
  } else if (id === "email" && !/^\S+@\S+\.\S+$/.test(value)) {
    error = "이메일 형식이 올바르지 않습니다.";
  }

  document.querySelector(`#${id}-error`).textContent = error;
  return error === "";
};

// 입력할 때마다 해당 칸 검사
fields.forEach((id) => {
  document.querySelector(`#${id}`).addEventListener("input", () => validate(id));
});

form.addEventListener("submit", (event) => {
  event.preventDefault(); // 새로고침(기본 동작) 막기

  const results = fields.map(validate);
  if (results.includes(false)) {
    success.textContent = "";
    return;
  }

  success.textContent = "문의가 접수되었습니다!";
  form.reset();
});
