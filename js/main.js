/* ==========================================================================
   КАНВА — общая логика интерфейса (все страницы)
   ========================================================================== */

/* ---- Индикатор загрузки страницы ---- */
window.addEventListener("load", () => {
  const loader = document.getElementById("page-loader");
  if (loader) {
    setTimeout(() => loader.classList.add("hidden"), 220);
  }
});

/* ---- Поиск в шапке ---- */
function initHeaderSearch() {
  const toggle = document.querySelector("[data-search-toggle]");
  const panel = document.querySelector("[data-search-panel]");
  const input = document.querySelector("[data-search-input]");
  if (!toggle || !panel) return;

  toggle.addEventListener("click", () => {
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) {
      setTimeout(() => input && input.focus(), 150);
    }
  });

  if (input) {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && input.value.trim()) {
        window.location.href = "catalog.html?q=" + encodeURIComponent(input.value.trim());
      }
    });
  }
}

/* ---- Активная ссылка навигации по текущей странице ---- */
function markActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a[data-page]").forEach((a) => {
    if (a.dataset.page === path) a.classList.add("active");
  });
}

/* ---- Ленивая загрузка изображений через IntersectionObserver ---- */
function initLazyLoad(root = document) {
  const imgs = root.querySelectorAll("img[data-src]");
  if (!("IntersectionObserver" in window)) {
    imgs.forEach((img) => {
      img.src = img.dataset.src;
      img.classList.add("loaded");
    });
    return;
  }
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          const src = img.dataset.src;
          if (src) {
            img.src = src;
            img.addEventListener("load", () => img.classList.add("loaded"), { once: true });
            img.removeAttribute("data-src");
          }
          obs.unobserve(img);
        }
      });
    },
    { rootMargin: "200px 0px" }
  );
  imgs.forEach((img) => observer.observe(img));
}

/* ---- Плавное появление секций при скролле ---- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => observer.observe(el));
}

/* ---- Тост-уведомление ---- */
let toastTimer = null;
function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.addEventListener("DOMContentLoaded", () => {
  initHeaderSearch();
  markActiveNav();
  initLazyLoad();
  initReveal();
});
