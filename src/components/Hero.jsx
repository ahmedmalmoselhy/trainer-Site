import { Link } from "react-router-dom";
import { trainer } from "../data.js";
import heroImg from "../img/hero-img.jpeg";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <span className="badge">مدرب شخصي </span>
          <h1>{trainer.tagline}</h1>
          <p>{trainer.subtitle}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/assessment">
              ابدأ تقييمك المجاني
            </Link>
            <Link className="btn btn-ghost" to="/plans">
              شوف الباقات
            </Link>
          </div>
        </div>

        <div className="hero-photo" aria-hidden="true">
          <div className="photo-placeholder">
          <img src={heroImg} alt="coachOmarPhoto" />
          </div>
        </div>
      </div>

      <div className="container stats">
        {trainer.stats.map((s) => (
          <div key={s.label} className="stat">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
