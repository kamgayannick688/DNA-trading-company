// Simple flat line icons for the company values.
// To add an icon: add an entry to "paths" with the same key used in valuesData.js.
const paths = {
  scale: (
    <>
      <path d="M24 7 V40" />
      <path d="M15 41 H33" />
      <path d="M9 14 H39" />
      <path d="M9 14 L4 27 M9 14 L14 27" />
      <path d="M4 27 H14 a5 5 0 0 1 -10 0" />
      <path d="M39 14 L34 27 M39 14 L44 27" />
      <path d="M34 27 H44 a5 5 0 0 1 -10 0" />
    </>
  ),
  bulb: (
    <>
      <path d="M17 28 C13 25 11 21 11 17 a13 13 0 0 1 26 0 c0 4 -2 8 -6 11 V33 H17 Z" />
      <path d="M19 38 H29" />
      <path d="M21 43 H27" />
    </>
  ),
  handshake: (
    <>
      <path d="M3 18 H9 V32 H3 Z" />
      <path d="M45 18 H39 V32 H45 Z" />
      <path d="M9 20 L17 16 H25 L21 22 C23 25 27 25 29 22 L33 17 L39 20 V30 L33 33 L28 38 C26 40 24 40 22 38 L20 36 L15 32 L9 30" />
    </>
  ),
  leaf: (
    <>
      <path d="M8 40 C8 22 20 8 40 8 C40 28 28 40 8 40 Z" />
      <path d="M8 40 L28 20" />
    </>
  ),
};

export default function ValueIcon({ name }) {
  return (
    <svg
      className="vi"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}