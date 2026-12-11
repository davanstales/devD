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
  themeMeta.setAttribute("content", isDark ? "#171916" : "#f1eee5");
}

function setActivePage(pageId) {
  setMobileMenuOpen(false);

  pageLinks.forEach((link) => {
    const isActive = link.hash === `#${pageId}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const pageName = pageLinks.find((link) => link.hash === `#${pageId}`)?.textContent;
  document.title = pageId === "home" ? "Portfolio" : pageName || "Portfolio";
}

const sectionObserver = new IntersectionObserver((entries) => {
  const visibleSections = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

  if (visibleSections.length) {
    setActivePage(visibleSections[0].target.id);
  }
}, {
  rootMargin: "-20% 0px -55% 0px",
  threshold: [0.05, 0.25, 0.5],
});

pages.forEach((page) => {
  sectionObserver.observe(page);
});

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

pageLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setMobileMenuOpen(false);
  });
});

const initialPage = pages.some((page) => `#${page.id}` === window.location.hash)
  ? window.location.hash.slice(1)
  : "home";
setActivePage(initialPage);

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

pages.forEach((page) => {
  page.classList.remove("is-entering");
  page.querySelectorAll("article, .values-row article, .language-card, .tool-card, .work-card").forEach((item, index) => {
    item.style.animationDelay = `${Math.min(index * 55, 330)}ms`;
  });
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-entering");
      observer.unobserve(entry.target);
    }
  });
}, {
  rootMargin: "0px 0px -12% 0px",
  threshold: 0.12,
});

pages.forEach((page) => revealObserver.observe(page));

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
