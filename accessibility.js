(() => {
  const main = document.querySelector("main");
  if (!main) return;
  if (!main.id) main.id = "conteudo";
  main.tabIndex = -1;
  const style = document.createElement("style");
  style.textContent = `
    .access-tools{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:.35rem 1rem;padding:.45rem max(1rem,calc((100vw - 72rem)/2));background:#0062ce;color:#fff;font:600 .8rem/1.4 Arial,sans-serif}
    .access-tools button,.access-tools a{border:0;border-radius:.35rem;padding:.3rem .45rem;background:transparent;color:inherit;font:inherit;cursor:pointer;text-decoration:none}
    .access-tools button:hover,.access-tools a:hover{text-decoration:underline}
    .access-tools :focus-visible{outline:2px solid #ffe54c;outline-offset:2px}
    .access-tools [aria-pressed=true]{background:#fff;color:#25232a}
    html.access-contrast,html.access-contrast body{background:#160d24!important;color:#fff!important}
    html.access-contrast body :where(*:not(svg):not(svg *):not(img):not(video):not(iframe)){
      color:#fff!important;background-color:transparent!important;border-color:#ad98ca!important;
      box-shadow:none!important;text-shadow:none!important
    }
    html.access-contrast body :is(header,footer,section,article,aside,.card,.wrap,.notification-popover,.profile-card,.job-card,.resource-card,.connection-card,.event-card,.category-card,.access-tools){
      background-color:#211333!important;background-image:none!important
    }
    html.access-contrast body :is(.hero,.hero-grid,.hero-copy,.hero-visual,.home-summary-card,.opportunities-shell){
      background-color:#211333!important;background-image:none!important
    }
    html.access-contrast body .hero::before,html.access-contrast body .hero::after,
    html.access-contrast body .job-card::before,html.access-contrast body .category-card::before{
      background:#211333!important;box-shadow:none!important
    }
    html.access-contrast body :is(a,button){color:#e3d3ff!important;text-decoration:underline!important}
    html.access-contrast body :is(button,.button,.btn,[role=button]){
      background-color:#34204d!important;border:1px solid #cbb0ff!important
    }
    html.access-contrast body :is(a,button):hover,html.access-contrast body :is(button,[aria-pressed=true]){
      background-color:#d5f35a!important;color:#211333!important
    }
    html.access-contrast body :is(a,button):hover *,html.access-contrast body :is(button,[aria-pressed=true]) *{
      color:inherit!important;background-color:transparent!important
    }
    html.access-contrast body :is(input,select,textarea){
      background:#160d24!important;color:#fff!important;border:1px solid #d7c4f6!important
    }
    html.access-contrast body :is(input,textarea)::placeholder{color:#d7c4f6!important;opacity:1}
    html.access-contrast body :is(mark,.hero-mark){background:#d5f35a!important;color:#211333!important}
    html.access-contrast body .impact-row i{background:#59476b!important}
    html.access-contrast body .impact-row b,html.access-contrast body .impact-divider{background:#cbb0ff!important}
    html.access-contrast body .impact-row i + i b{background:#d5f35a!important}
    html.access-contrast body :focus-visible{outline:3px solid #d5f35a!important;outline-offset:3px}
  `;
  document.head.append(style);
  const tools = document.createElement("nav");
  tools.className = "access-tools";
  tools.setAttribute("aria-label", "Acessibilidade");
  tools.innerHTML = '<strong>Acessibilidade</strong><button type="button" data-size="-1" aria-label="Diminuir texto">A−</button><button type="button" data-size="1" aria-label="Aumentar texto">A+</button><button type="button" data-size="0">Texto padrão</button><button type="button" data-contrast aria-pressed="false"><svg class="inline-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg> Alto contraste</button><a data-skip>Ir para o conteúdo</a>';
  tools.querySelector("[data-skip]").href = "#" + main.id;
  tools.querySelector("[data-skip]").addEventListener("click", () => main.focus());
  const root = document.documentElement;
  let settings = { size: 0, contrast: false };
  try { settings = { ...settings, ...JSON.parse(localStorage.getItem("elas-access") || "{}") }; } catch {}
  const apply = () => {
    root.style.fontSize = settings.size ? (100 + settings.size * 10) + "%" : "";
    root.classList.toggle("access-contrast", !!settings.contrast);
    tools.querySelector("[data-contrast]").setAttribute("aria-pressed", String(!!settings.contrast));
    try { localStorage.setItem("elas-access", JSON.stringify(settings)); } catch {}
  };
  tools.querySelectorAll("[data-size]").forEach(button => button.addEventListener("click", () => {
    const step = Number(button.dataset.size);
    settings.size = step === 0 ? 0 : Math.max(-1, Math.min(3, settings.size + step));
    apply();
  }));
  tools.querySelector("[data-contrast]").addEventListener("click", () => { settings.contrast = !settings.contrast; apply(); });
  document.body.prepend(tools);
  apply();
})();
