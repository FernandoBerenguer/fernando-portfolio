import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';

export interface TabEntry {
  id: string;
  company: string;
  project: string;
  role: string;
  period: string;
  summary?: string;
  bullets: string[];
  stack: string[];
}

interface Props {
  entries: TabEntry[];
  label: string;
}

interface PillBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export default function ExperienceTabs({ entries, label }: Props) {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [pill, setPill] = useState<PillBox>({ x: 0, y: 0, w: 0, h: 0 });
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const measure = () => {
    const el = tabRefs.current[active];
    if (!el) return;
    setPill({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
  };

  // Posiciona la "píldora" bajo la pestaña activa antes de pintar.
  useLayoutEffect(() => {
    measure();
    setReady(true);
  }, [active]);

  // Reajusta si cambia el tamaño del listado (responsive, fuentes).
  useEffect(() => {
    const list = listRef.current;
    if (!list || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [active]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const n = entries.length;
    let next = -1;
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        next = (index + 1) % n;
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        next = (index - 1 + n) % n;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = n - 1;
        break;
      default:
        return;
    }
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className={`exp${ready ? ' is-ready' : ''}`}>
      <div className="exp-tabs" role="tablist" aria-label={label} ref={listRef}>
        <span
          className="exp-pill"
          aria-hidden="true"
          style={{
            width: pill.w,
            height: pill.h,
            transform: `translate(${pill.x}px, ${pill.y}px)`,
          }}
        />
        {entries.map((entry, i) => (
          <button
            key={entry.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`exp-tab-${entry.id}`}
            aria-selected={i === active}
            aria-controls={`exp-panel-${entry.id}`}
            tabIndex={i === active ? 0 : -1}
            className="exp-tab"
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <span className="exp-tab-company">{entry.company}</span>
            <span className="exp-tab-project">{entry.project}</span>
            <span className="exp-tab-period">{entry.period}</span>
          </button>
        ))}
      </div>

      <div className="exp-panels">
        {entries.map((entry, i) => (
          <div
            key={entry.id}
            role="tabpanel"
            id={`exp-panel-${entry.id}`}
            aria-labelledby={`exp-tab-${entry.id}`}
            hidden={i !== active}
            tabIndex={0}
            className="exp-panel"
          >
            <header className="exp-panel-head">
              <h3 className="exp-role">{entry.role}</h3>
              <p className="exp-company">
                {entry.company} · {entry.project}
              </p>
              <p className="exp-period">{entry.period}</p>
            </header>

            {entry.summary && <p className="exp-summary">{entry.summary}</p>}

            <ul className="exp-bullets" role="list">
              {entry.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            <ul className="chip-list" role="list">
              {entry.stack.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
