document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btnPrint");
  if (btn) btn.addEventListener("click", () => window.print());
});
