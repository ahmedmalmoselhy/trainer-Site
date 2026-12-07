import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { testimonials } from "../data.js";

export default function TestimonialGallery({ limit, showMore = false }) {
  const items = limit ? testimonials.slice(0, limit) : testimonials;
  const [active, setActive] = useState(null); // index أو null

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % items.length)),
    [items.length]
  );
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      // في الـ RTL السهم الشمال = التالي
      if (e.key === "ArrowLeft") next();
      if (e.key === "ArrowRight") prev();
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [active, close, next, prev]);

  return (
    <section className="section alt">
      <div className="container">
        <h2 className="center">آراء العملاء</h2>
        <p className="center sub">رسائل حقيقية من عملائي. دوس على أي صورة لتكبيرها</p>

        <div className="shots">
          {items.map((t, i) => (
            <button
              key={t.id}
              className="shot"
              onClick={() => setActive(i)}
              aria-label={`تكبير الرأي رقم ${i + 1}`}
            >
              <img src={t.src} alt={t.alt} loading="lazy" />
            </button>
          ))}
        </div>

        {showMore && (
          <div className="center more-link">
            <Link className="btn btn-ghost" to="/results">
              شوف كل الآراء
            </Link>
          </div>
        )}
      </div>

      {active !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="عرض الصورة"
          onClick={close}
        >
          <button className="lb-btn lb-close" onClick={close} aria-label="إغلاق">
            ✕
          </button>
          {items.length > 1 && (
            <>
              <button
                className="lb-btn lb-prev"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="السابق"
              >
                ›
              </button>
              <button
                className="lb-btn lb-next"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="التالي"
              >
                ‹
              </button>
            </>
          )}
          <img
            src={items[active].src}
            alt={items[active].alt}
            onClick={(e) => e.stopPropagation()}
          />
          <span className="lb-count">
            {active + 1} / {items.length}
          </span>
        </div>
      )}
    </section>
  );
}
