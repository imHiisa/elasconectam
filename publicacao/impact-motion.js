(() => {
  const section = document.querySelector('#por-que');
  if (!section) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let generation = 0;
  const numbers = Array.from(section.querySelectorAll('.impact-number'), element => {
    const finalText = element.textContent;
    const visible = document.createElement('span');
    visible.setAttribute('aria-hidden', 'true');
    visible.textContent = finalText;
    const accessible = document.createElement('span');
    accessible.className = 'impact-sr-only';
    accessible.textContent = finalText;
    element.replaceChildren(visible, accessible);
    const decimals = Number(element.dataset.decimals || 0);
    return { element, visible, finalText, value: Number(element.dataset.number),
      format: new Intl.NumberFormat('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) };
  });
  const reset = () => {
    generation++;
    section.classList.remove('impact-animate');
    numbers.forEach(item => { item.visible.textContent = item.finalText; });
  };
  const animate = () => {
    if (motion.matches) return;
    const current = ++generation;
    section.classList.add('impact-animate');
    numbers.forEach((item, index) => {
      const start = performance.now() + index * 100;
      const frame = now => {
        if (current !== generation) return;
        const progress = Math.min(1, Math.max(0, (now - start) / 950));
        const eased = 1 - Math.pow(1 - progress, 3);
        item.visible.textContent = progress === 1 ? item.finalText : `${item.element.dataset.prefix || ''}${item.format.format(item.value * eased)}${item.element.dataset.suffix || ''}`;
        if (progress < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });
  };
  if (!('IntersectionObserver' in window)) { animate(); return; }
  let inside = false;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        inside = false;
        reset();
      } else if (!inside && entry.intersectionRatio >= 0.15) {
        inside = true;
        animate();
      }
    });
  }, { threshold: [0, 0.15] });
  observer.observe(section);
  motion.addEventListener('change', () => { reset(); inside = false; observer.unobserve(section); observer.observe(section); });
})();
