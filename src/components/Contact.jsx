import { useState } from "react";
import { trainer } from "../data.js";
import { waLink } from "../whatsapp.js";

const GOAL_OPTIONS = ["تخسيس", "بناء عضل", "لياقة عامة", "تأهيل بعد إصابة"];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", goal: GOAL_OPTIONS[0], note: "" });

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const message =
      `أهلاً كابتن، أنا ${form.name}\n` +
      `رقمي: ${form.phone}\n` +
      `هدفي: ${form.goal}\n` +
      (form.note ? `ملاحظات: ${form.note}` : "");
    window.open(waLink(message), "_blank", "noopener");
  };

  return (
    <section id="contact" className="section">
      <div className="container narrow">
        <h2 className="center">ابدأ رحلتك دلوقتي</h2>
        <p className="center sub">
          املا البيانات وهتتحول لرسالة واتساب جاهزة ليا
        </p>

        <form className="card contact-form" onSubmit={submit}>
          <label>
            الاسم
            <input required value={form.name} onChange={set("name")} />
          </label>
          <label>
            رقم الموبايل
            <input required type="tel" inputMode="tel" value={form.phone} onChange={set("phone")} />
          </label>
          <label>
            هدفك
            <select value={form.goal} onChange={set("goal")}>
              {GOAL_OPTIONS.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>
          <label>
            ملاحظات (اختياري)
            <textarea rows="3" value={form.note} onChange={set("note")} />
          </label>
          <button className="btn btn-primary" type="submit">
            ابعت على واتساب
          </button>
        </form>

        <p className="center muted">
          أو تابعني على{" "}
          <a href={trainer.instagram} target="_blank" rel="noreferrer">
            إنستجرام
          </a>
        </p>
      </div>
    </section>
  );
}
