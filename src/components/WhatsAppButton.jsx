import { waLink } from "../whatsapp.js";

export default function WhatsAppButton() {
  return (
    <a
      className="wa-float"
      href={waLink("أهلاً كابتن، عندي استفسار")}
      target="_blank"
      rel="noreferrer"
      aria-label="تواصل عبر واتساب"
    >
      <svg
        viewBox="0 0 24 24"
        width="28"
        height="28"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5Z" />
        <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.3-1.3-2-1-.9.8a4 4 0 0 1-1.9-1.9l.8-.9-1-2L9 9.500Z" />
      </svg>
    </a>
  );
}
