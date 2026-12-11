// Simple flat line icons for the company values.
// To add an icon: add a new entry to "paths" with the same key used in valuesData.js.
const paths = {
  shield: (
    <>
      <path d="M24 4 L40 10 V22 C40 33 33 41 24 44 C15 41 8 33 8 22 V10 Z" />
      <path d="M17 24 L22 29 L31 18" />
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