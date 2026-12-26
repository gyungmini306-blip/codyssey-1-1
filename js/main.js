// 0. 화면 상태를 한곳에서 일관되게 관리하는 중앙 state 객체
const state = {
  theme: "light",
  menuOpen: false,
  projectStatus: "idle",
  repos: [],
  selectedLang: "전체"
};

// 1. 다크 모드 버튼을 누르면 테마 상태를 바꾸고 localStorage에 저장한다.
const themeBtn = document.querySelector(".theme-btn");

try {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    state.theme = savedTheme;
  }
} catch {
  // 저장소를 읽을 수 없으면 기본 라이트 테마를 사용
}

const renderTheme = () => {
  document.documentElement.setAttribute("data-theme", state.theme);
  themeBtn.setAttribute("aria-pressed", String(state.theme === "dark"));
};

themeBtn.addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  renderTheme();
  try {
    localStorage.setItem("theme", state.theme);
  } catch {
    // 저장이 차단돼도 현재 페이지에서는 테마를 바꿀 수 있음
  }
});

renderTheme(); // 처음 열 때 한 번 적용

// 2. 모바일에서 메뉴를 열고, 항목을 선택하면 닫는다.
const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".menu");

const setMenu = (open) => {
  state.menuOpen = open;
  menu.classList.toggle("active", state.menuOpen);
  hamburger.setAttribute("aria-expanded", String(state.menuOpen));
};

hamburger.setAttribute("aria-label", "메뉴");
setMenu(false);
hamburger.addEventListener("click", () => setMenu(!state.menuOpen));
document.querySelectorAll(".menu a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// 3. toggle의 두 번째 값이 참이면 클래스를 붙이고, 거짓이면 뺀다.
const header = document.querySelector("header");
const topBtn = document.querySelector(".top-btn");
const updateScroll = () => {
  header.classList.toggle("scrolled", window.scrollY >= 60);
  topBtn.classList.toggle("show", window.scrollY >= 300);
};

window.addEventListener("scroll", updateScroll);
updateScroll();
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 4. 섹션이 20% 이상 보이면 한 번만 나타나게 한다.
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.intersectionRatio >= 0.2) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll(".fade").forEach((section) => observer.observe(section));

// 5. GitHub 저장소를 불러와 언어별로 필터링하고 카드로 표시한다.
const githubUser = "gyungmini306-blip";
const filtersBox = document.querySelector(".filters");
const cards = document.querySelector(".cards");
const statusText = document.querySelector(".status");
const retryBtn = document.querySelector(".retry-btn");

const createCard = ({ name, description, language }) => {
  const card = document.createElement("article");
  card.className = "card";
  // 주소만 HTML에 넣고, API가 준 이름과 설명은 글자로 표시한다.
  const url = `https://github.com/${githubUser}/${encodeURIComponent(name)}`;
  card.innerHTML = `<h3><a href="${url}"></a></h3><p></p><small class="lang"></small>`;
  card.querySelector("a").textContent = name;
  card.querySelector("p").textContent = description || "설명 없음";
  card.querySelector(".lang").textContent = language || "기타";
  return card;
};

// [보너스] 선택된 언어에 맞는 저장소만 array.filter()로 걸러 렌더링한다.
const renderFilteredProjects = () => {
  const filtered = state.repos.filter(
    (repo) => state.selectedLang === "전체" || (repo.language || "기타") === state.selectedLang
  );
  cards.replaceChildren(...filtered.map(createCard));
};

const renderFilters = () => {
  const languages = ["전체", ...new Set(state.repos.map((repo) => repo.language || "기타"))];
  const buttons = languages.map((lang) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn";
    btn.textContent = lang;
    btn.classList.toggle("active", lang === state.selectedLang);
    btn.setAttribute("aria-pressed", String(lang === state.selectedLang));
    btn.addEventListener("click", () => {
      state.selectedLang = lang;
      renderFilters();
      renderFilteredProjects();
    });
    return btn;
  });
  filtersBox.replaceChildren(...buttons);
};

// 요청 상태에 따라 안내 문구, 재시도 버튼, 필터, 카드 목록을 갱신한다.
const messages = {
  loading: "로딩 중...",
  success: "",
  empty: "표시할 프로젝트가 없습니다.",
  error: "프로젝트를 불러올 수 없습니다."
};

const renderProjects = (projectStatus, repos = []) => {
  state.projectStatus = projectStatus;
  statusText.textContent = messages[projectStatus];
  retryBtn.classList.remove("show");
  if (projectStatus === "error") retryBtn.classList.add("show");

  if (projectStatus === "success") {
    state.repos = repos;
    state.selectedLang = "전체";
    renderFilters();
    renderFilteredProjects();
  } else {
    state.repos = [];
    filtersBox.replaceChildren();
    cards.replaceChildren();
  }
};

const loadProjects = async () => {
  // 로딩 중 중복 요청 방지
  if (state.projectStatus === "loading") return;
  renderProjects("loading");

  try {
    const res = await fetch(`https://api.github.com/users/${githubUser}/repos`);
    if (!res.ok) throw new Error(res.status); // 403(요청 제한) 등도 에러로 처리

    const repos = await res.json();
    renderProjects(repos.length === 0 ? "empty" : "success", repos);
  } catch {
    renderProjects("error");
  }
};

retryBtn.addEventListener("click", loadProjects);
loadProjects();

// 6. 입력 중에는 해당 칸만, 제출할 때는 세 칸을 모두 검사한다.
const form = document.querySelector("form");
const success = document.querySelector(".success");
const fields = ["name", "email", "message"];
// 브라우저의 이메일 검사에 더해 도메인에 점이 있는지 확인
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

fields.forEach((id) => {
  document.querySelector(`#${id}`).addEventListener("input", () => {
    success.textContent = "";
    validate(id);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault(); // 새로고침(기본 동작) 막기

  const errors = fields.filter((id) => !validate(id));
  if (errors.length > 0) {
    success.textContent = "";
    document.querySelector(`#${errors[0]}`).focus();
    return;
  }

  success.textContent = "입력 형식이 올바릅니다.";
  form.reset(); // 입력칸 비우기
});
