/* ==========================================================
   script.js - Agrim Vij portfolio
   Features: 1) dark / light mode  2) contact form check
             3) back-to-top button
   ========================================================== */

/* ---------- 1. Dark / light mode ---------- */
const root = document.documentElement;          // the <html> element

// Read the saved choice; if there is none, follow the device setting.
function getStartTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch (error) { /* storage blocked: ignore */ }
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

// Change the theme: CSS reads the data-theme attribute on <html>.
function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  const button = document.getElementById("theme-toggle");
  if (button) {
    button.setAttribute("aria-pressed", String(theme === "light"));
    button.setAttribute("aria-label", theme === "light" ? "Switch to dark mode" : "Switch to light mode");
  }
}

setTheme(getStartTheme());                      // runs at once, so there is no flash

/* ---------- Everything else waits until the page has loaded ---------- */
document.addEventListener("DOMContentLoaded", function () {
  setTheme(root.getAttribute("data-theme"));    // sync the button label

  /* 1. Theme button: flip the theme and remember it */
  document.getElementById("theme-toggle").addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    setTheme(next);
    try { localStorage.setItem("theme", next); } catch (error) { /* ignore */ }
  });

  /* ---------- 2. Contact form check ---------- */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;   // text@text.domain

  // Show (or clear) the error message under one field
  function showError(field, message) {
    document.getElementById(field.id + "-error").textContent = message;
    field.setAttribute("aria-invalid", message ? "true" : "false");
  }

  // Returns an error message, or "" when the field is fine
  function checkField(field) {
    const value = field.value.trim();
    if (field.id === "email") {
      if (value === "") return "Please enter your email address.";
      if (!emailPattern.test(value)) return "That email doesn't look right. Try name@example.com.";
    } else if (value === "") {
      return field.id === "name" ? "Please enter your name." : "Please write a message.";
    }
    return "";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();                      // stop the page from sending yet
    status.textContent = "";
    let firstBad = null;

    for (const field of form.querySelectorAll("input, textarea")) {
      const message = checkField(field);
      showError(field, message);
      if (message && !firstBad) firstBad = field;
    }

    if (firstBad) { firstBad.focus(); return; }  // errors found: stay on the form

    status.textContent = "Looks good! Opening your email app...";
    setTimeout(function () { form.submit(); }, 800);
  });

  // Clear a field's error as soon as the visitor starts fixing it
  form.addEventListener("input", function (event) {
    if (event.target.getAttribute("aria-invalid") === "true") showError(event.target, "");
  });

  /* ---------- 3. Back-to-top button ---------- */
  const toTop = document.getElementById("to-top");

  // Show the button once the page has scrolled down 400 px
  function updateToTop() {
    toTop.classList.toggle("show", window.scrollY > 400);
  }
  window.addEventListener("scroll", updateToTop);
  updateToTop();                                 // also check once on load

  toTop.addEventListener("click", function () {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  });
});
