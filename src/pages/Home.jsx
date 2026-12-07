import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import Plans from "../components/Plans.jsx";
import Transformations from "../components/Transformations.jsx";
import TestimonialGallery from "../components/TestimonialGallery.jsx";
import usePageTitle from "../usePageTitle.js";
import { trainer } from "../data.js";

const steps = [
  { n: 1, title: "جاوب على التقييم", text: "أسئلة بسيطة عن جسمك وهدفك ونظام يومك، بتاخد حوالي 5 دقايق." },
  { n: 2, title: "أجهزلك خطتك", text: "برنامج تمرين وتغذية مناسب لظروفك، وأتواصل معاك لو محتاج أي توضيح." },
  { n: 3, title: "نبدأ ونتابع", text: "متابعة منتظمة وتعديل للخطة حسب تقدمك لحد ما توصل لهدفك." },
];

export default function Home() {
  usePageTitle("");
  return (
    <>
      <Hero />

      <section className="section">
        <div className="container">
          <h2 className="center">ازاي نبدأ؟</h2>
          <p className="center sub">تلات خطوات بسيطة</p>
          <div className="grid-3">
            {steps.map((s) => (
              <div key={s.n} className="card step">
                <span className="step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container about-teaser">
          <h2>{trainer.about.title}</h2>
          <p className="lead">{trainer.about.text}</p>
          <Link className="btn btn-ghost" to="/about">
            اعرف أكتر عني
          </Link>
        </div>
      </section>

      <Plans />
      <Transformations limit={3} showMore />
      <TestimonialGallery limit={3} showMore />
    </>
  );
}
