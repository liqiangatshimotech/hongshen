const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const mobilePanel = document.querySelector(".mobile-panel");
const backTop = document.querySelector(".back-top");

const syncHeader = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 12);
};

window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();

if (menuToggle && mobilePanel) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    mobilePanel.hidden = expanded;
    document.body.classList.toggle("menu-open", !expanded);
  });
}

if (backTop) {
  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

document.querySelectorAll("[data-message-form]").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const note = form.querySelector(".form-note");
    const data = Object.fromEntries(new FormData(form).entries());
    const records = JSON.parse(localStorage.getItem("hsgjzzyMessages") || "[]");
    records.push({ ...data, createdAt: new Date().toISOString() });
    localStorage.setItem("hsgjzzyMessages", JSON.stringify(records));
    if (note) note.textContent = "信息已提交，正在跳转...";
    setTimeout(() => {
      window.location.href = "/success.html";
    }, 450);
  });
});

const searchInput = document.querySelector("[data-search-input]");
if (searchInput) {
  const results = [...document.querySelectorAll(".search-result")];
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    results.forEach(item => {
      const text = item.dataset.searchText.toLowerCase();
      item.hidden = Boolean(query) && !text.includes(query);
    });
  });
}
