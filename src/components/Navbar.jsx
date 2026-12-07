import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { trainer } from "../data.js";

const links = [
  { to: "/", label: "الرئيسية", end: true },
  { to: "/about", label: "عني" },
  { to: "/plans", label: "الباقات" },
  { to: "/results", label: "النتائج" },
  { to: "/calculator", label: "الحاسبة" },
  { to: "/faq", label: "أسئلة شائعة" },
  { to: "/contact", label: "تواصل" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    return () => document.body.classList.remove("no-scroll");
  }, [open]);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo">
          {trainer.name}
        </Link>

        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="القائمة الرئيسية">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end}>
              {l.label}
            </NavLink>
          ))}
          <Link className="btn btn-primary nav-cta" to="/assessment">
            ابدأ التقييم
          </Link>
        </nav>

        <button
          className={`menu-btn ${open ? "is-open" : ""}`}
          aria-label="القائمة"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
