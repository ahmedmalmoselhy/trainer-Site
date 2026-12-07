import { useMemo, useState } from "react";

const ACTIVITY = [
  { value: 1.2, label: "قليل الحركة (شغل مكتبي)" },
  { value: 1.375, label: "نشاط خفيف (1-3 تمارين أسبوعياً)" },
  { value: 1.55, label: "نشاط متوسط (3-5 تمارين أسبوعياً)" },
  { value: 1.725, label: "نشاط عالي (6-7 تمارين أسبوعياً)" },
];

const GOALS = [
  { id: "cut", label: "تخسيس", delta: -500 },
  { id: "maintain", label: "تثبيت الوزن", delta: 0 },
  { id: "bulk", label: "زيادة عضل", delta: 300 },
];

export default function Calculator() {
  const [form, setForm] = useState({
    gender: "male",
    age: 25,
    height: 175,
    weight: 80,
    activity: 1.375,
    goal: "cut",
  });

  const set = (key) => (e) => {
    const raw = e.target.value;
    const numeric = ["age", "height", "weight", "activity"].includes(key);
    setForm((f) => ({ ...f, [key]: numeric ? Number(raw) : raw }));
  };

  const result = useMemo(() => {
    const { gender, age, height, weight, activity, goal } = form;
    if (!age || !height || !weight) return null;

    // معادلة Mifflin-St Jeor
    const bmr =
      10 * weight + 6.25 * height - 5 * age + (gender === "male" ? 5 : -161);
    const tdee = bmr * activity;
    const delta = GOALS.find((g) => g.id === goal).delta;
    const calories = Math.round(tdee + delta);

    const protein = Math.round(weight * 2); // 2 جم لكل كجم
    const fat = Math.round((calories * 0.25) / 9);
    const carbs = Math.max(
      0,
      Math.round((calories - protein * 4 - fat * 9) / 4)
    );
    const bmi = weight / Math.pow(height / 100, 2);

    return { calories, protein, fat, carbs, bmi: bmi.toFixed(1) };
  }, [form]);

  return (
    <section id="calculator" className="section alt">
      <div className="container">
        <h2 className="center">حاسبة السعرات والماكروز</h2>
        <p className="center sub">
          تقدير مبدئي، وخطتك الفعلية بتتظبط معاك بعد التقييم
        </p>

        <div className="calc">
          <form className="card calc-form" onSubmit={(e) => e.preventDefault()}>
            <label>
              النوع
              <select value={form.gender} onChange={set("gender")}>
                <option value="male">ذكر</option>
                <option value="female">أنثى</option>
              </select>
            </label>
            <label>
              السن
              <input type="number" min="14" max="90" value={form.age} onChange={set("age")} />
            </label>
            <label>
              الطول (سم)
              <input type="number" min="120" max="230" value={form.height} onChange={set("height")} />
            </label>
            <label>
              الوزن (كجم)
              <input type="number" min="30" max="250" value={form.weight} onChange={set("weight")} />
            </label>
            <label className="full">
              مستوى النشاط
              <select value={form.activity} onChange={set("activity")}>
                {ACTIVITY.map((a) => (
                  <option key={a.value} value={a.value}>
                    {a.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="full">
              الهدف
              <select value={form.goal} onChange={set("goal")}>
                {GOALS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.label}
                  </option>
                ))}
              </select>
            </label>
          </form>

          <div className="card calc-result">
            {result ? (
              <>
                <div className="big-number">
                  {result.calories.toLocaleString("ar-EG")}
                  <small> سعر حراري يومياً</small>
                </div>
                <div className="macros">
                  <div>
                    <strong>{result.protein}</strong>
                    <span>بروتين (جم)</span>
                  </div>
                  <div>
                    <strong>{result.carbs}</strong>
                    <span>كارب (جم)</span>
                  </div>
                  <div>
                    <strong>{result.fat}</strong>
                    <span>دهون (جم)</span>
                  </div>
                </div>
                <p className="muted">مؤشر كتلة الجسم (BMI): {result.bmi}</p>
              </>
            ) : (
              <p className="muted">أدخل بياناتك لعرض النتيجة</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
