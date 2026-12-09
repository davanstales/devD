const pageLinks = [...document.querySelectorAll(".tab-link")];
const pages = [...document.querySelectorAll(".page-panel")];
const themeToggle = document.querySelector("#theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const mobileMenuToggle = document.querySelector("#mobile-menu-toggle");
const pageNavigation = document.querySelector(".tabs");

function setMobileMenuOpen(isOpen) {
  mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
  mobileMenuToggle.setAttribute("aria-label", isOpen ? "Close page navigation" : "Open page navigation");
  pageNavigation.classList.toggle("is-menu-open", isOpen);
}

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

  setMobileMenuOpen(false);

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

  const pageName = pageLinks.find((link) => link.hash === `#${pageId}`).textContent;
  document.title = pageId === "home" ? "David Dela Cruz" : `${pageName} — David Dela Cruz`;
}

setTheme(window.localStorage.getItem("portfolio-theme") || "dark");
mobileMenuToggle.addEventListener("click", () => {
  setMobileMenuOpen(mobileMenuToggle.getAttribute("aria-expanded") !== "true");
});
pageNavigation.addEventListener("click", (event) => {
  if (event.target.closest(".tab-link")) {
    setMobileMenuOpen(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenuToggle.getAttribute("aria-expanded") === "true") {
    setMobileMenuOpen(false);
    mobileMenuToggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!pageNavigation.contains(event.target)) {
    setMobileMenuOpen(false);
  }
});
themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  window.localStorage.setItem("portfolio-theme", nextTheme);
  themeToggle.classList.remove("is-animating");
  requestAnimationFrame(() => themeToggle.classList.add("is-animating"));
});
themeToggle.addEventListener("animationend", () => themeToggle.classList.remove("is-animating"));

const exploreWorkButton = document.querySelector("#explore-work");
exploreWorkButton.addEventListener("click", (event) => {
  if (Math.random() < 0.01) {
    event.preventDefault();
    window.location.href = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
  }
});

window.addEventListener("hashchange", showPage);
showPage();

const typedNameText = document.querySelector("#typed-name-text");
const typingCaret = document.querySelector(".typing-caret");
const typedName = "David Alan Dela Cruz";

if (typedNameText && typingCaret) {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const finishTyping = () => {
    typedNameText.textContent = typedName;
    typingCaret.classList.add("is-finished");
  };

  if (prefersReducedMotion.matches) {
    finishTyping();
  } else {
    typedNameText.textContent = "";

    let characterIndex = 0;

    const eraseName = () => {
      if (typedNameText.textContent.length === 0) {
        typingCaret.classList.remove("is-finished");
        characterIndex = 0;
        window.setTimeout(typeName, 500);
        return;
      }

      typedNameText.textContent = typedNameText.textContent.slice(0, -1);
      window.setTimeout(eraseName, 38);
    };

    const typeName = () => {
      if (characterIndex >= typedName.length) {
        typingCaret.classList.add("is-finished");
        window.setTimeout(eraseName, 1800);
        return;
      }

      typedNameText.textContent += typedName.charAt(characterIndex);
      characterIndex += 1;
      window.setTimeout(typeName, 72);
    };

    window.setTimeout(typeName, 420);
  }
}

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

const interactiveSurfaces = document.querySelectorAll(
  ".home-page, .profile-card, .project-card, .skill-group, .language-card, .tool-card, .work-card, .certificate-card"
);

if (window.matchMedia("(hover: hover)").matches) {
  interactiveSurfaces.forEach((surface) => {
    surface.addEventListener("pointermove", (event) => {
      const rect = surface.getBoundingClientRect();
      surface.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
      surface.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
      surface.classList.add("is-pointer-active");
    });

    surface.addEventListener("pointerleave", () => {
      surface.classList.remove("is-pointer-active");
    });
  });
}

const rippleTargets = document.querySelectorAll(".button, .tab-link, .theme-toggle, .round-link, .social-link");
rippleTargets.forEach((target) => {
  target.addEventListener("pointerdown", (event) => {
    const rect = target.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "interaction-ripple";
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    target.append(ripple);
    ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
  });
});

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
