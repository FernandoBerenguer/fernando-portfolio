import { useState, useEffect } from 'react';

interface Props {
  initialTheme: 'dark' | 'light';
  labelToLight: string;
  labelToDark: string;
}

function SunIcon() {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={true}
    >
      <circle cx={12} cy={12} r={5} />
      <line x1={12} y1={1} x2={12} y2={3} />
      <line x1={12} y1={21} x2={12} y2={23} />
      <line x1={4.22} y1={4.22} x2={5.64} y2={5.64} />
      <line x1={18.36} y1={18.36} x2={19.78} y2={19.78} />
      <line x1={1} y1={12} x2={3} y2={12} />
      <line x1={21} y1={12} x2={23} y2={12} />
      <line x1={4.22} y1={19.78} x2={5.64} y2={18.36} />
      <line x1={18.36} y1={5.64} x2={19.78} y2={4.22} />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={true}
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export default function ThemeToggle({ initialTheme, labelToLight, labelToDark }: Props) {
  const [theme, setTheme] = useState<'dark' | 'light'>(initialTheme);

  useEffect(() => {
    const actual =
      document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    if (actual !== theme) setTheme(actual);
  }, []);

  function toggle() {
    const next: 'dark' | 'light' = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    if (next === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* almacenamiento no disponible: el tema solo dura esta visita */
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label={theme === 'dark' ? labelToLight : labelToDark}
      title={theme === 'dark' ? labelToLight : labelToDark}
      type="button"
      className="theme-toggle"
    >
      {/* Ambos iconos van en el HTML y el CSS muestra uno según data-theme,
          así no hay parpadeo al navegar con las view transitions. */}
      <span className="icon-sun">
        <SunIcon />
      </span>
      <span className="icon-moon">
        <MoonIcon />
      </span>
    </button>
  );
}
