const toggle = document.getElementById("darkModeToggle");
const icon = document.getElementById("darkIcon");

// Ver preferencia guardada o la del sistema
const preferred = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia(
  "(prefers-color-scheme: dark)"
).matches;

if (preferred === "dark" || (!preferred && systemPrefersDark)) {
  document.body.classList.add("dark");
  icon.classList.remove("bi-moon-fill");
  icon.classList.add("bi-sun-fill");
  icon.style.color = "yellow";
}

// Toggle manual
toggle.addEventListener("click", (e) => {
  e.preventDefault();
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    icon.classList.remove("bi-moon-fill");
    icon.classList.add("bi-sun-fill");
    icon.style.color = "yellow";
    localStorage.setItem("theme", "dark");
  } else {
    icon.classList.remove("bi-sun-fill");
    icon.classList.add("bi-moon-fill");
    icon.style.color = "#0d6efd";
    localStorage.setItem("theme", "light");
  }
});

// AOS (puedes dejarlo igual)
AOS.init({ once: true, duration: 700, offset: 60 });

// Bloquear clic derecho
document.addEventListener("contextmenu", function (e) {
  e.preventDefault();
  alert("⚠️ Acción deshabilitada en esta página.");
});

// Cerrar el menú al hacer clic en un enlace
document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const navbar = document.querySelector(".navbar-collapse");
    if (navbar.classList.contains("show")) {
      new bootstrap.Collapse(navbar).toggle();
    }
  });
});
