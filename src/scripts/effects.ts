/**
 * Efectos de puntero: spotlight, tilt e imán.
 *
 * - Solo se activan con puntero real (hover: hover y pointer: fine) y sin
 *   prefers-reduced-motion: reduce. En cualquier otro caso no se añade nada.
 * - Se inicializan en astro:page-load y devuelven una función de limpieza, de modo
 *   que al navegar con las view transitions no queden listeners duplicados.
 * - Solo usan transform / translate / opacity, sin librerías.
 */

const SPOT = '.strength-card, .layer-card, .facts, .contact-card, .hero-card';
const TILT = '.strength-card, .layer-card';
const MAGNET = '.hero-cta, .btn';

const TILT_MAX_DEG = 4;
const MAGNET_STRENGTH = 0.25;
const MAGNET_MAX_PX = 6;

const clamp = (v: number, max: number) => Math.max(-max, Math.min(max, v));

export function initEffects(): () => void {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canHover || reduce) return () => {};

  const ac = new AbortController();
  const { signal } = ac;
  const touched: HTMLElement[] = [];

  // Añade una transición propia sin perder las que el elemento ya tenía.
  const addTransition = (el: HTMLElement, extra: string) => {
    el.style.transition = `${getComputedStyle(el).transition}, ${extra}`;
  };

  // Escucha el puntero con una sola actualización por fotograma.
  const track = (
    el: HTMLElement,
    move: (x: number, y: number, rect: DOMRect) => void,
    leave: () => void,
  ) => {
    let raf = 0;
    let px = 0;
    let py = 0;

    el.addEventListener(
      'pointermove',
      (e) => {
        px = e.clientX;
        py = e.clientY;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          move(px, py, el.getBoundingClientRect());
        });
      },
      { signal, passive: true },
    );

    el.addEventListener(
      'pointerleave',
      () => {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        leave();
      },
      { signal },
    );

    signal.addEventListener('abort', () => {
      if (raf) cancelAnimationFrame(raf);
    });
  };

  // Spotlight: solo escribe la posición; el dibujo lo hace el CSS (.fx-spot::before).
  document.querySelectorAll<HTMLElement>(SPOT).forEach((el) => {
    el.classList.add('fx-spot');
    touched.push(el);
    track(
      el,
      (x, y, r) => {
        el.style.setProperty('--mx', `${x - r.left}px`);
        el.style.setProperty('--my', `${y - r.top}px`);
      },
      () => {},
    );
  });

  // Tilt suave en tarjetas
  document.querySelectorAll<HTMLElement>(TILT).forEach((el) => {
    touched.push(el);
    addTransition(el, 'transform 180ms ease-out');
    track(
      el,
      (x, y, r) => {
        const nx = (x - r.left) / r.width - 0.5;
        const ny = (y - r.top) / r.height - 0.5;
        el.style.willChange = 'transform';
        el.style.transform = `perspective(900px) rotateX(${(-ny * TILT_MAX_DEG * 2).toFixed(2)}deg) rotateY(${(nx * TILT_MAX_DEG * 2).toFixed(2)}deg)`;
      },
      () => {
        el.style.transform = '';
        el.style.willChange = '';
      },
    );
  });

  // Imán en botones: se desplazan un poco hacia el puntero.
  document.querySelectorAll<HTMLElement>(MAGNET).forEach((el) => {
    touched.push(el);
    addTransition(el, 'translate 180ms ease-out');
    track(
      el,
      (x, y, r) => {
        const dx = clamp((x - (r.left + r.width / 2)) * MAGNET_STRENGTH, MAGNET_MAX_PX);
        const dy = clamp((y - (r.top + r.height / 2)) * MAGNET_STRENGTH, MAGNET_MAX_PX);
        el.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      },
      () => {
        el.style.translate = '';
      },
    );
  });

  return () => {
    ac.abort();
    touched.forEach((el) => {
      el.classList.remove('fx-spot');
      el.style.removeProperty('--mx');
      el.style.removeProperty('--my');
      el.style.removeProperty('transform');
      el.style.removeProperty('translate');
      el.style.removeProperty('transition');
      el.style.removeProperty('will-change');
    });
  };
}
