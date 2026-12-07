import { testimonials } from "../data.js";

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="center">آراء العملاء</h2>
        <div className="grid-3">
          {testimonials.map((t) => (
            <blockquote key={t.id} className="card quote">
              <p>{t.text}</p>
              <footer>— {t.name}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
