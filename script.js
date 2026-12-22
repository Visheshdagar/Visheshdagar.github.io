// Theme toggle with persistence
const toggleBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("vd-theme");
if (savedTheme === "light") {
  document.body.classList.add("light");
  toggleBtn.textContent = "☾";
}
toggleBtn.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  toggleBtn.textContent = isLight ? "☾" : "☀";
  localStorage.setItem("vd-theme", isLight ? "light" : "dark");
});

// Project category filtering
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".project-card").forEach((card) => {
      const cats = (card.dataset.category || "").split(/\s+/);
      card.classList.toggle("hidden", filter !== "all" && !cats.includes(filter));
    });
  });
});

// One-click email copy
const copyBtn = document.getElementById("copy-email-btn");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      const orig = copyBtn.textContent;
      copyBtn.textContent = "Copied! ✓ " + email;
      setTimeout(() => (copyBtn.textContent = orig), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}
