const root = document.documentElement;
const themeBtn = document.getElementById("theme");
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

/* ---------- Theme (dark by default, remembered) ---------- */
function setTheme(mode) {
  root.dataset.theme = mode;
  themeBtn.setAttribute(
    "aria-label",
    mode === "dark" ? "Switch to light mode" : "Switch to dark mode"
  );
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = mode === "dark" ? "#0e0d0c" : "#f6f1ea";
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved === "light" ? "light" : "dark");

themeBtn.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

/* ---------- Mobile menu ---------- */
function closeMenu() {
  menu.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
  burger.setAttribute("aria-label", "Open menu");
}
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

/* ---------- Highlight the current section in the menu ---------- */
const links = [...menu.querySelectorAll("a")];
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((l) =>
          l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
}

/* ---------- Typing effect ---------- */
const typed = document.getElementById("typed");
const roles = ["Web developer", "Computer science student", "Front-end creator"];
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typed.textContent = roles[0];
} else {
  let r = 0, c = 0, del = false;
  (function tick() {
    const word = roles[r];
    typed.textContent = word.slice(0, c);
    let wait = del ? 40 : 90;
    if (!del && c === word.length) { del = true; wait = 1400; }
    else if (del && c === 0) { del = false; r = (r + 1) % roles.length; wait = 350; }
    else c += del ? -1 : 1;
    setTimeout(tick, wait);
  })();
}
