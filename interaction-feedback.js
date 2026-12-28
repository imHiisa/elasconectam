(() => {
  window.renderInterestButton = (button, saved) => {
    button.setAttribute("aria-pressed", String(saved));
    button.replaceChildren(document.createTextNode(saved ? "Interesse salvo " : "Salvar interesse "));
    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = saved ? "✓" : "＋";
    button.append(icon);
  };
  document.addEventListener("DOMContentLoaded", () => {
    let interests = [];
    try { interests = JSON.parse(localStorage.getItem(DemoAccounts.dataKey("elasconectam-interesses")) || "[]"); } catch {}
    if (!Array.isArray(interests)) interests = [];
    document.querySelectorAll("[data-interest]").forEach(button => {
      window.renderInterestButton(button, interests.includes(button.dataset.interest));
    });
  });
})();