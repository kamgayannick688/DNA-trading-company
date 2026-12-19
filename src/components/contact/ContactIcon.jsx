// Flat line icons for the contact cards (stroke uses the parent's colour)
const paths = {
  whatsapp: (
    <>
      <path d="M8 40l3-10A17 17 0 1 1 18 37z" />
      <path d="M18 19c0 6 5 11 11 11l3-3-4-2-2 1.5c-2-1-4-3-5-5l1.5-2-2-4z" />
    </>
  ),
  email: (
    <>
      <rect x="6" y="10" width="36" height="28" />
      <path d="M6 12l18 15L42 12" />
    </>
  ),
  hours: (
    <>
      <circle cx="24" cy="24" r="17" />
      <path d="M24 13v11l8 5" />
    </>
  ),
};

export default function ContactIcon({ name }) {
  return (
    <svg
      className="ci"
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