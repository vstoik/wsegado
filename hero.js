/* Hero: el panel negro se desvanece al bajar.
   Arranca despacio y al final desaparece más rápido.
   Ajustes: ALCANCE (cuánto hay que bajar), CURVA (más alto = más "de golpe"),
   PARALAX (velocidad del movimiento) y ZOOM (cuánto se achica). */
(() => {
  const hero = document.querySelector('.hero');
  const box = hero && hero.querySelector('.hero__in');
  if (!box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ALCANCE = 0.75, CURVA = 2.5, PARALAX = 0.35, ZOOM = 0.08;
  let alto = hero.offsetHeight, pendiente = false, terminado = false;

  const dibujar = () => {
    pendiente = false;
    const y = window.scrollY;
    if (y > alto) {
      if (!terminado) {
        box.style.opacity = 0;
        hero.style.setProperty('--p', 1);
        terminado = true;
      }
      return;
    }
    terminado = false;
    const p = Math.min(y / (alto * ALCANCE), 1);
    box.style.opacity = 1 - Math.pow(p, CURVA);
    box.style.transform = `translate3d(0,${y * PARALAX}px,0) scale(${1 - ZOOM * p})`;
    hero.style.setProperty('--p', p);
  };

  const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(dibujar); } };

  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', () => { alto = hero.offsetHeight; pedir(); });
  dibujar();
})();
