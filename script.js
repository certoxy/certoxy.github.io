// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Simple visit counter (per browser)
const key = "myWebsiteVisitCount";
const current = Number(localStorage.getItem(key) || "0") + 1;
localStorage.setItem(key, String(current));
document.getElementById("visitCount").textContent = String(current);

// Today’s date
const d = new Date();
document.getElementById("todayDate").textContent =
  d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });

// Theme toggle
const themeBtn = document.getElementById("themeBtn");
const themeKey = "myWebsiteTheme";

function applyTheme(value) {
  document.body.classList.toggle("light", value === "light");
}

applyTheme(localStorage.getItem(themeKey) || "dark");

themeBtn.addEventListener("click", () => {
  const isLight = document.body.classList.contains("light");
  const next = isLight ? "dark" : "light";
  localStorage.setItem(themeKey, next);
  applyTheme(next);
});

// Fake contact form submit (we’ll wire real email later)
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = new FormData(form).get("name");
  status.textContent = `Thanks, ${name}! (This is a demo for now.)`;
  form.reset();
});
