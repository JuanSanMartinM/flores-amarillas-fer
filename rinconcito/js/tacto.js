// Vibración en iPhone (iOS 26.5 o más nuevo). Safari no deja vibrar a las páginas: solo da un toquecito cuando el dedo
// mueve de verdad un interruptor nativo. Aquí se pone uno invisible bajo el dedo: al tocar da un tic, y al deslizar
// se recorre para que el dedo cruce su mitad cada vez que el juego pide vibrar.
// La técnica de deslizar viene de github.com/ilyassesalama/vibration (MIT, © 2026 Ilyasse).
const Roza = (() => {
  const activo = TACTO === 'toque' && !!window.TACTO_NUEVO, ANCHO = 4000, LADOS = [ANCHO / 4, ANCHO * 3 / 4], ESPERA = 250;
  const BASE = '-webkit-appearance:none;appearance:none;position:absolute;margin:0;padding:0;border:0;opacity:0;', QUIETO = BASE + 'left:0;top:0;width:100%;height:100%';
  const S9 = new WeakMap(); let d = null;
  const coloca = () => { const b = d.s.host.getBoundingClientRect(); d.s.sw.style.cssText = BASE + `top:0;left:${d.x - b.left - LADOS[d.lado]}px;width:${ANCHO}px;height:8px;pointer-events:none`; void d.s.sw.offsetWidth; };
  const cruza = () => { d.lado = 1 - d.lado; d.pend = false; d.hubo = true; coloca(); };
  const dedo = L => { for (const t of L) if (d && t.identifier === d.id) return t; };
  if (activo) {
    const o = { capture: true, passive: true };
    addEventListener('touchstart', e => { const s = S9.get(e.target); if (!s || d || e.targetTouches.length !== 1) return; const t = e.changedTouches[0]; clearTimeout(s.t); d = { s, id: t.identifier, t0: performance.now(), x: t.clientX, lado: 0, pend: Roza.antes, quiere: Roza.antes }; Roza.antes = false; coloca(); }, o);
    addEventListener('touchmove', e => { const t = d && dedo(e.changedTouches); if (!t) return; d.x = t.clientX; if (d.pend && performance.now() - d.t0 > ESPERA) cruza(); else coloca(); }, o);
    const fin = e => { if (!d || !dedo(e.changedTouches)) return; const { s, t0, quiere, hubo } = d; d = null;
      if (!quiere || hubo) { s.sw.style.display = 'none'; void s.sw.offsetWidth; } // si ya vibró al deslizar, no repite al soltar
      s.t = setTimeout(() => { s.sw.style.cssText = QUIETO; }, Math.max(60, t0 + ESPERA + 50 - performance.now())); };
    addEventListener('touchend', fin, o); addEventListener('touchcancel', fin, o);
    // El juego sigue viendo lo que hay debajo del dedo, no la capa invisible
    for (const n of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel']) addEventListener(n, e => { const s = S9.get(e.target); if (!s) return; if (n === 'pointerdown') s.bajo = document.elementsFromPoint(e.clientX, e.clientY).find(x => x !== s.host) || s.host.parentElement; const b = s.bajo || s.host.parentElement; Object.defineProperty(e, 'target', { configurable: true, get: () => b }); }, true);
    // Todos los botones dan su toquecito
    document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('button'); if (!b || b.disabled || b.querySelector('label[for=tic]')) return; if (getComputedStyle(b).position === 'static') b.style.position = 'relative'; const l = document.createElement('label'); l.htmlFor = 'tic'; l.dataset.boton = 1; l.className = 'tic'; l.setAttribute('aria-hidden', 'true'); b.append(l); }, true);
    document.documentElement.classList.add('roza');
  }
  return {
    activo, antes: false,
    pon(el) { if (!activo || !el) return; el.removeAttribute('for'); const host = document.createElement('span'), sw = document.createElement('input'); host.setAttribute('aria-hidden', 'true'); host.style.cssText = 'position:absolute;inset:0;display:block;z-index:1;contain:strict;touch-action:none;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent'; sw.type = 'checkbox'; sw.setAttribute('switch', ''); sw.tabIndex = -1; sw.style.cssText = QUIETO; host.attachShadow({ mode: 'closed' }).append(sw); el.append(host); S9.set(host, { host, sw }); },
    pide() { if (d) { d.pend = d.quiere = true; } else this.antes = true; },
  };
})();
