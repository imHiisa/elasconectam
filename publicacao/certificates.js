(() => {
  const style = document.createElement("style");
  style.textContent = `
    .resource-card .complete-course{margin:.4rem 0 0;padding:.55rem .8rem;border:1px solid #7c3aed;border-radius:999px;color:#5826aa;background:#fff;font-weight:700;cursor:pointer}
    .resource-card .complete-course:hover{background:#7c3aed;color:#fff}
    .resource-card .complete-course:disabled{color:#514b58;background:#eee;cursor:default}
    .certificate-list{display:grid;gap:.6rem;padding-left:1.2rem;color:#514b58}
    .certificate-list button{border:1px solid #7c3aed;border-radius:.6rem;padding:.55rem .75rem;background:#fff;color:#5925a8;cursor:pointer;text-align:left}
  `;
  document.head.append(style);
  const key = () => DemoAccounts.dataKey("elasconectam-certificados");
  const read = () => {
    try { return JSON.parse(localStorage.getItem(key()) || "[]"); } catch { return []; }
  };
  const profile = () => DemoAccounts.current();
  const escape = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const download = certificate => {
    const html = `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Certificado demonstrativo</title>
      <style>body{font:20px/1.5 Georgia,serif;color:#302044;margin:4rem;text-align:center}main{border:4px solid #7c3aed;padding:3rem}h1{color:#7c3aed}@media print{body{margin:1rem}}</style>
      <main><p>ElasConectam</p><h1>Certificado demonstrativo</h1><p>Certificamos que</p><h2>${escape(certificate.name)}</h2>
      <p>concluiu a demonstração do curso</p><h2>${escape(certificate.course)}</h2><p>${escape(certificate.date)}</p>
      <p>Documento de demonstração sem validade acadêmica.</p></main></html>`;
    const url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "certificado-" + certificate.course.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".html";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  document.querySelectorAll('.resource-card[data-kind="curso"]').forEach(card => {
    const course = card.querySelector("h3").textContent.trim();
    const button = document.createElement("button");
    button.type = "button";
    button.className = "complete-course";
    const status = document.createElement("small");
    status.setAttribute("role", "status");
    const update = () => {
      const done = !!profile() && read().some(item => item.course === course);
      button.textContent = done ? "Curso concluído" : "Concluir curso (demo)";
      button.disabled = done;
    };
    button.addEventListener("click", () => {
      const user = profile();
      if (!user) {
        status.replaceChildren();
        const link = document.createElement("a");
        link.href = "meu-espaco.html";
        link.textContent = "Entre em Meu espaço para obter o certificado.";
        status.append(link);
        return;
      }
      const items = read();
      if (!items.some(item => item.course === course)) items.push({ course, name: user.name, date: new Date().toLocaleDateString("pt-BR") });
      try {
        localStorage.setItem(key(), JSON.stringify(items));
        status.textContent = "Certificado disponível em Meu espaço.";
        update();
      } catch { status.textContent = "Não foi possível salvar o certificado."; }
    });
    card.append(button, status);
    update();
  });
  const list = document.querySelector("#certificate-list");
  const renderCertificates = () => {
    if (!list) return;
    list.replaceChildren();
    if (!profile()) return;
    const items = read();
    if (!items.length) {
      const item = document.createElement("li");
      item.textContent = "Conclua um curso demonstrativo para receber um certificado.";
      list.append(item);
    }
    items.forEach(certificate => {
      const item = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Baixar certificado · " + certificate.course;
      button.addEventListener("click", () => download(certificate));
      item.append(button);
      list.append(item);
    });
  };
  renderCertificates();
  document.addEventListener("demo-profile-opened", renderCertificates);
})();
