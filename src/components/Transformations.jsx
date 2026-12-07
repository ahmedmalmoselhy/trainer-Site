import { Link } from "react-router-dom";
import { transformations } from "../data.js";

export default function Transformations({ limit, showMore = false }) {
  const items = limit ? transformations.slice(0, limit) : transformations;

  return (
    <section className="section">
      <div className="container">
        <h2 className="center">نتائج عملائي</h2>
        <p className="center sub">
          صور قبل وبعد حقيقية (استبدل المكان ده بصور عملائك بعد موافقتهم)
        </p>
        <div className="grid-3">
          {items.map((t) => (
            <figure key={t.id} className="card transform">
              <div className="before-after">
                <div className="photo-placeholder small">قبل</div>
                <div className="photo-placeholder small">بعد</div>
              </div>
              <figcaption>
                <strong>{t.name}</strong>
                <span>{t.result}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        {showMore && (
          <div className="center more-link">
            <Link className="btn btn-ghost" to="/results">
              شوف كل النتائج
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
