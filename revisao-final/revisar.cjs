const fs = require('fs');
const path = require('path');
const vm = require('vm');
const pages = ['index.html','oportunidades.html','cursos.html','conectar.html','meu-espaco.html','empresas.html'];
const problems = [];
let references = 0, scripts = 0;
for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = match[1];
    if (/^(?:https?:|data:|mailto:|tel:|javascript:|#)/i.test(url)) continue;
    const file = decodeURIComponent(url.split(/[?#]/)[0]);
    if (!file) continue;
    references++;
    if (!fs.existsSync(path.resolve(path.dirname(page), file))) problems.push({page, missing: file});
  }
  for (const match of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)) {
    if (!match[1].trim()) continue;
    scripts++;
    try { new vm.Script(match[1], {filename: page}); }
    catch (error) { problems.push({page, script: error.message}); }
  }
}
console.log(JSON.stringify({pages: pages.length, references, inlineScripts: scripts, problems}, null, 2));
