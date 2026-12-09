const pageLinks = [...document.querySelectorAll(".tab-link")];
const pages = [...document.querySelectorAll(".page-panel")];
const themeToggle = document.querySelector("#theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeToggle.setAttribute("title", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeMeta.setAttribute("content", isDark ? "#171a18" : "#f6f5f0");
}

function showPage() {
  const requestedPage = window.location.hash.slice(1);
  const pageId = pages.some((page) => page.id === requestedPage) ? requestedPage : "home";

  pages.forEach((page) => {
    page.hidden = page.id !== pageId;
  });

  pageLinks.forEach((link) => {
    const isActive = link.hash === `#${pageId}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  document.title = `${pageLinks.find((link) => link.hash === `#${pageId}`).textContent} — David Alan Dela Cruz`;
}

setTheme(window.localStorage.getItem("portfolio-theme") === "dark" ? "dark" : "light");
themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  window.localStorage.setItem("portfolio-theme", nextTheme);
  themeToggle.classList.remove("is-animating");
  requestAnimationFrame(() => themeToggle.classList.add("is-animating"));
});
themeToggle.addEventListener("animationend", () => themeToggle.classList.remove("is-animating"));

window.addEventListener("hashchange", showPage);
showPage();

const activePageObserver = new MutationObserver(() => {
  const activePage = document.querySelector(".page-panel:not([hidden])");
  if (!activePage) return;

  activePage.classList.remove("is-entering");
  void activePage.offsetWidth;
  activePage.classList.add("is-entering");

  activePage.querySelectorAll("article, .values-row article, .language-card, .tool-card, .work-card").forEach((item, index) => {
    item.style.animationDelay = `${Math.min(index * 55, 330)}ms`;
  });
});

activePageObserver.observe(document.querySelector("#main-content"), {
  attributes: true,
  subtree: true,
  attributeFilter: ["hidden"],
});

const profileCard = document.querySelector(".profile-card");
if (profileCard && window.matchMedia("(hover: hover)").matches) {
  profileCard.addEventListener("pointermove", (event) => {
    const rect = profileCard.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    profileCard.style.setProperty("--tilt-x", `${x * 5}deg`);
    profileCard.style.setProperty("--tilt-y", `${y * -5}deg`);
  });

  profileCard.addEventListener("pointerleave", () => {
    profileCard.style.setProperty("--tilt-x", "0deg");
    profileCard.style.setProperty("--tilt-y", "0deg");
  });
}

document.querySelectorAll(".certificate-photo").forEach((photo) => {
  const revealPhoto = () => {
    if (photo.naturalWidth > 0) {
      photo.parentElement.classList.add("has-photo");
    }
  };

  photo.addEventListener("load", revealPhoto);
  if (photo.complete) revealPhoto();
});

document.querySelector("#message-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const subject = `Portfolio message from ${formData.get("name")}`;
  const body = `${formData.get("message")}\n\nReply to: ${formData.get("email")}`;
  const recipient = "davidalanlano@gmail.com";
  const composeUrl = new URL("https://mail.google.com/mail/");
  composeUrl.search = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: recipient,
    su: subject,
    body,
  });
  window.open(composeUrl, "_blank", "noopener,noreferrer");
});
