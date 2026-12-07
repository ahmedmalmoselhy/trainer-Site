import { trainer } from "../data.js";
import heroImg from "../img/hero-img.jpeg"

export default function About() {
  const { about } = trainer;
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div className="about-photo" aria-hidden="true">
          <div className="photo-placeholder">
            <img src={heroImg} alt="" />
          </div>
        </div>
        <div>
          <h2>{about.title}</h2>
          <p className="lead">{about.text}</p>
          <ul className="check-list">
            {about.certs.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
