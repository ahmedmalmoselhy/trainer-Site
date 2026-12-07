import { Link } from "react-router-dom";

export default function CtaBanner() {
  return (
    <section className="section cta-section">
      <div className="container">
        <div className="cta-banner">
          <h2>جاهز تبدأ؟</h2>
          <p>جاوب على كام سؤال عن نفسك وأنا هجهزلك خطة مناسبة ليك.</p>
          <Link className="btn btn-primary" to="/assessment">
            ابدأ تقييمك المجاني
          </Link>
        </div>
      </div>
    </section>
  );
}
