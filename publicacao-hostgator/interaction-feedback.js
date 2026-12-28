(() => {
  window.renderInterestButton = (button, saved) => {
    button.setAttribute("aria-pressed", String(saved));
    button.replaceChildren(document.createTextNode(saved ? "Interesse salvo " : "Salvar interesse "));
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("class", "inline-icon");
    icon.setAttribute("fill", "none");
    icon.setAttribute("stroke", "currentColor");
    icon.setAttribute("stroke-width", "2");
    icon.setAttribute("stroke-linecap", "round");
    icon.setAttribute("stroke-linejoin", "round");
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = saved ? '<path d="m5 12 4 4L19 6"/>' : '<path d="M12 5v14M5 12h14"/>';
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