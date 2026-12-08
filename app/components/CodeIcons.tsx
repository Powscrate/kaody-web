/**
 * Small, dependency-free brand marks for the trust strip.
 * Simplified glyphs — not the official multi-colour logos, but recognisable
 * at 20–24 px and fine to ship under fair-use monochrome marks.
 */

type P = { className?: string; title?: string };

function Svg({ children, className, title, viewBox = '0 0 24 24' }: P & { children: React.ReactNode; viewBox?: string }) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? 'img' : 'presentation'}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {children}
    </svg>
  );
}

export const JsIcon = (p: P) => (
  <Svg {...p}>
    <rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.4" />
    <path d="M12.6 9v5.4c0 1.3-.9 2.1-2.2 2.1-1 0-1.7-.4-2.2-1.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M18.4 9.4c-.6-.4-1.3-.6-2-.6-1.4 0-2.3.7-2.3 1.8 0 1 .7 1.5 2 1.9 1.4.4 2.4 1 2.4 2.3 0 1.3-1.1 2.2-2.6 2.2-.8 0-1.6-.2-2.2-.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </Svg>
);

export const TsIcon = (p: P) => (
  <Svg {...p}>
    <rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.4" />
    <path d="M6 9.6h6M9 9.6V17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M18.6 10.6c-.6-.4-1.3-.6-2-.6-1.4 0-2.3.7-2.3 1.8 0 1 .7 1.5 2 1.9 1.3.4 2.3.8 2.3 2 0 1-1 1.7-2.3 1.7-.8 0-1.6-.2-2.2-.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </Svg>
);

export const PythonIcon = (p: P) => (
  <Svg {...p}>
    <path
      d="M11.9 3c-2 0-3.4.7-3.4 2.3v2.1h4.9v.9H6.9C5.2 8.3 4.2 9.5 4.2 11.5s.9 3.1 2.5 3.1h1.4v-2.2c0-1.7 1.4-3 3.2-3h3.3c1.6 0 2.7-1.1 2.7-2.7V5.3C17.3 3.7 15.4 3 13 3h-1.1Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M12.1 21c2 0 3.4-.7 3.4-2.3v-2.1h-4.9v-.9h6.5c1.7 0 2.7-1.2 2.7-3.2s-.9-3.1-2.5-3.1h-1.4v2.2c0 1.7-1.4 3-3.2 3h-3.3c-1.6 0-2.7 1.1-2.7 2.7v1.4c0 1.6 1.9 2.3 4.3 2.3h1.1Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <circle cx="9.6" cy="5.4" r=".9" fill="currentColor" />
    <circle cx="14.4" cy="18.6" r=".9" fill="currentColor" />
  </Svg>
);

export const RustIcon = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.3" />
    <path d="M12 3.8v2.1M12 18.1v2.1M3.8 12h2.1M18.1 12h2.1M6.2 6.2l1.5 1.5M16.3 16.3l1.5 1.5M17.8 6.2l-1.5 1.5M7.7 16.3l-1.5 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M14 11h3M14 13h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </Svg>
);

export const GoIcon = (p: P) => (
  <Svg {...p}>
    <path d="M2.5 9.6h4.2M2.2 12.4h4.5M3.3 15.2h3.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path
      d="M15.2 8.4a5.6 5.6 0 1 0 0 7.2M15.2 9.2v5.6"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <circle cx="15.2" cy="12" r=".9" fill="currentColor" />
    <path d="M18.4 8.9c1 .9 1.5 1.9 1.5 3.1s-.5 2.2-1.5 3.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </Svg>
);

export const BashIcon = (p: P) => (
  <Svg {...p}>
    <rect x="2.2" y="3.8" width="19.6" height="16.4" rx="2.6" stroke="currentColor" strokeWidth="1.4" />
    <path d="M6.4 9.4 9.2 12l-2.8 2.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M11.6 15h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Svg>
);

export const HtmlIcon = (p: P) => (
  <Svg {...p}>
    <path d="M4.6 3h14.8l-1.4 16.1L12 21l-6-1.9L4.6 3Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    <path d="M8 7.5h8l-.6 6.7-3.4 1.1-3.4-1.1" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    <path d="M8.6 13.9h6.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </Svg>
);

export const CssIcon = (p: P) => (
  <Svg {...p}>
    <path d="M4.6 3h14.8l-1.4 16.1L12 21l-6-1.9L4.6 3Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    <path d="M15.2 8H8.4l.3 3.6h6.1l-.5 5-2.3.7-2.3-.7-.2-2" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" />
  </Svg>
);

export const NodeIcon = (p: P) => (
  <Svg {...p}>
    <path d="m12 2.6 8.2 4.7v9.4L12 21.4l-8.2-4.7V7.3L12 2.6Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    <path d="M9.4 16V9.8l5.2 6.2V9.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const GitIcon = (p: P) => (
  <Svg {...p}>
    <circle cx="7" cy="6" r="2.3" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="7" cy="18" r="2.3" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="17" cy="12" r="2.3" stroke="currentColor" strokeWidth="1.4" />
    <path d="M7 8.3v7.4M14.9 10.9 9 7.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M17 14.3c0 2.4-2 3.7-5 3.7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </Svg>
);

export const AndroidIcon = (p: P) => (
  <Svg {...p}>
    <path
      d="M6 16.5v-5a6 6 0 0 1 12 0v5M6 16.5h12M6 16.5a1.8 1.8 0 0 0 1.8 1.8h.6a1.8 1.8 0 0 0 1.8-1.8M18 16.5a1.8 1.8 0 0 1-1.8 1.8h-.6a1.8 1.8 0 0 1-1.8-1.8"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path d="m7.4 6.2 1.5 2.2M16.6 6.2l-1.5 2.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="9.7" cy="10.4" r=".9" fill="currentColor" />
    <circle cx="14.3" cy="10.4" r=".9" fill="currentColor" />
  </Svg>
);

export const GitHubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.1c-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.26 5.69.41.36.78 1.06.78 2.14v3.17c0 .3.2.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);
