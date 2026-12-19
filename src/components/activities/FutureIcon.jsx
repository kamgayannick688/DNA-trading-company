// Flat line icons for the future areas (stroke uses the parent's colour)
const paths = {
  trade: (
    <>
      <circle cx="24" cy="24" r="16" />
      <ellipse cx="24" cy="24" rx="7" ry="16" />
      <path d="M8 24h32M10 15h28M10 33h28" />
    </>
  ),
  digital: (
    <>
      <rect x="6" y="9" width="36" height="25" />
      <path d="M17 41h14M24 34v7" />
      <path d="M19 16l-6 5 6 5M29 16l6 5-6 5" />
    </>
  ),
  agri: (
    <>
      <path d="M24 41V22" />
      <path d="M24 27C24 17 16 12 8 12c0 10 6 15 16 15z" />
      <path d="M24 22c0-8 6-13 16-13 0 9-6 14-16 13z" />
      <path d="M12 41h24" />
    </>
  ),
  logistics: (
    <>
      <path d="M4 14h24v22H4z" />
      <path d="M28 21h8l6 7v8H28" />
      <circle cx="13" cy="37" r="4" />
      <circle cx="34" cy="37" r="4" />
    </>
  ),
};

export default function FutureIcon({ name }) {
  return (
    <svg
      className="fi"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}