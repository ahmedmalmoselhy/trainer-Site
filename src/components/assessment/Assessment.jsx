import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { assessment as cfg } from "../../data.js";
import { waLink } from "../../whatsapp.js";
import { Field, TextInput, TextArea, ChipGroup, YesNo, Slider, Follow } from "./fields.jsx";


const STORAGE_KEY = "assessment-v1";

const DAYS = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];

const STEPS = [
  { title: "بياناتك" },
  { title: "التمرين" },
  { title: "نمط حياتك" },
  { title: "الأكل" },
  { title: "الصحة والالتزام" },
];

const initial = {
  // 1
  name: "",
  phone: "",
  email: "",
  age: "",
  height: "",
  weight: "",
  goal: "",
  timeframe: "",
  // 2
  place: "",
  days: [],
  trainTime: "",
  firstGym: "",
  gymStopReason: "",
  gymStopDuration: "",
  hadCoach: "",
  coachLeaveReason: "",
  experience: "",
  // 3
  dayType: "",
  workHours: "",
  activity: "",
  effort: "",
  sleepHours: "",
  sleepRegular: "",
  stress: 5,
  smoker: "",
  // 4
  typicalDay: "",
  eatOut: "",
  likes: "",
  dislikes: "",
  water: "",
  drinks: "",
  sugarDrinks: "",
  tools: [],
  budget: "",
  // 5
  health: "",
  healthDetails: "",
  meds: "",
  injury: "",
  injuryDetails: "",
  commitment: 7,
  notes: "",
  consent: false,
};

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { answers: initial, step: 0 };
    const saved = JSON.parse(raw);
    return {
      answers: { ...initial, ...saved.answers, consent: false },
      step: Math.min(Math.max(saved.step || 0, 0), STEPS.length - 1),
    };
  } catch {
    return { answers: initial, step: 0 };
  }
}

const inRange = (v, min, max) => {
  const n = Number(v);
  return v !== "" && !Number.isNaN(n) && n >= min && n <= max;
};

function validate(step, a) {
  const e = {};
  if (step === 0) {
    if (!a.name.trim()) e.name = "اكتب اسمك";
    if (a.phone.replace(/\D/g, "").length < 8) e.phone = "اكتب رقم موبايل صحيح عشان نتواصل معاك";
    if (a.email && !/^\S+@\S+\.\S+$/.test(a.email)) e.email = "الإيميل مش مظبوط";
    if (!inRange(a.age, 12, 90)) e.age = "اكتب سن صحيح";
    if (!inRange(a.height, 100, 230)) e.height = "اكتب الطول بالسنتيمتر";
    if (!inRange(a.weight, 30, 300)) e.weight = "اكتب الوزن بالكيلو";
    if (!a.goal) e.goal = "اختار هدفك";
  }
  if (step === 1) {
    if (!a.place) e.place = "اختار مكان التمرين";
    if (a.days.length === 0) e.days = "اختار يوم واحد على الأقل";
  }
  if (step === 4) {
    if (!a.consent) e.consent = "لازم توافق قبل الإرسال";
  }
  return e;
}

const yn = (v) => (v === "yes" ? "أيوه" : v === "no" ? "لأ" : "");

// الأسماء العربي هي اللي هتظهر في الإيميل، بالترتيب ده
function buildPayload(a) {
  const rows = [
    ["الاسم", a.name],
    ["رقم الموبايل", a.phone],
    ["الإيميل", a.email],
    ["السن", a.age],
    ["الطول (سم)", a.height],
    ["الوزن (كجم)", a.weight],
    ["الهدف الأساسي", a.goal],
    ["الإطار الزمني", a.timeframe],
    ["مكان التمرين", a.place],
    ["أيام التمرين", a.days.join("، ")],
    ["وقت التمرين", a.trainTime],
    ["أول مرة جيم؟", yn(a.firstGym)],
    ["سبب التوقف عن الجيم", a.gymStopReason],
    ["بقاله قد إيه مبطل", a.gymStopDuration],
    ["تابع مع كوتش قبل كده؟", yn(a.hadCoach)],
    ["سبب ترك المتابعة", a.coachLeaveReason],
    ["مستوى الخبرة", a.experience],
    ["طبيعة اليوم (شغل/دراسة)", a.dayType],
    ["ساعات العمل/الدراسة", a.workHours],
    ["مستوى الحركة", a.activity],
    ["نوع المجهود", a.effort],
    ["ساعات النوم", a.sleepHours],
    ["انتظام النوم", a.sleepRegular],
    ["الضغط النفسي (من 10)", String(a.stress)],
    ["بيدخن؟", yn(a.smoker)],
    ["يوم أكل عادي", a.typicalDay],
    ["أكل من بره في الأسبوع", a.eatOut],
    ["أكل بيحبه", a.likes],
    ["أكل مبيحبوش/حساسية", a.dislikes],
    ["المية يومياً (لتر)", a.water],
    ["قهوة/شاي/مشروبات طاقة", a.drinks],
    ["نوع السكر في المشروبات", a.sugarDrinks],
    ["أدوات الطبخ", a.tools.join("، ")],
    ["ميزانية الأكل والمكملات", a.budget],
    ["أمراض مزمنة/هضم؟", yn(a.health)],
    ["تفاصيل الحالة الصحية", a.healthDetails],
    ["أدوية ومكملات", a.meds],
    ["إصابات/مشاكل مفاصل؟", yn(a.injury)],
    ["تفاصيل الإصابات", a.injuryDetails],
    ["الالتزام (من 10)", String(a.commitment)],
    ["تفاصيل إضافية", a.notes],
  ];
  const payload = { _subject: `طلب تقييم جديد من ${a.name}` };
  rows.forEach(([k, v]) => {
    if (v !== "" && v != null) payload[k] = v;
  });
  if (a.email) payload._replyto = a.email;
  return payload;
}

export default function Assessment() {
  const saved = useRef(loadSaved()).current;
  const [answers, setAnswers] = useState(saved.answers);
  const [step, setStep] = useState(saved.step);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const topRef = useRef(null);
  const first = useRef(true);

  const set = (key) => (value) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  };

  // حفظ تلقائي (من غير الموافقة)
  useEffect(() => {
    if (status === "done") return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ answers: { ...answers, consent: false }, step })
      );
    } catch {
      /* التخزين مش متاح، عادي */
    }
  }, [answers, step, status]);

  // الصعود لأول الفورم عند تغيير الخطوة
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step, status]);

  const focusFirstError = (errs) => {
    const key = Object.keys(errs).find((k) => errs[k]);
    if (!key) return;
    requestAnimationFrame(() => {
      document
        .querySelector(`[data-field="${key}"]`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  };

  const next = () => {
    const errs = validate(step, answers);
    if (Object.values(errs).some(Boolean)) {
      setErrors(errs);
      focusFirstError(errs);
      return;
    }
    setErrors({});
    setStep((s) => s + 1);
  };

  const back = () => {
    setErrors({});
    setStep((s) => Math.max(0, s - 1));
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(step, answers);
    if (Object.values(errs).some(Boolean)) {
      setErrors(errs);
      focusFirstError(errs);
      return;
    }

    if (!cfg.formEndpoint) {
      console.warn(
        "[assessment] مفيش رابط Formspree في src/data.js (assessment.formEndpoint). الإرسال مش مفعل."
      );
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(cfg.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(buildPayload(answers)),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        /* ignore */
      }
      setStatus("done");
    } catch (err) {
      console.error("[assessment] فشل الإرسال", err);
      setStatus("error");
    }
  };

  const a = answers;
  const isLast = step === STEPS.length - 1;

  /* ---------- شاشة النجاح ---------- */
  if (status === "done") {
    return (
      <section className="section">
        <div className="container narrow" ref={topRef}>
          <div className="card done-card">
            <div className="done-icon" aria-hidden="true">✓</div>
            <h2>وصلني تقييمك يا {a.name.split(" ")[0]}</h2>
            <p className="lead">
              هراجع إجاباتك وأتواصل معاك على رقم <strong dir="ltr">{a.phone}</strong> قريباً
              بالخطة المناسبة.
            </p>
            <ul className="summary">
              <li>
                <span>الهدف</span>
                <strong>{a.goal}</strong>
              </li>
              <li>
                <span>مكان التمرين</span>
                <strong>{a.place}</strong>
              </li>
              <li>
                <span>أيام التمرين</span>
                <strong>{a.days.join("، ")}</strong>
              </li>
            </ul>
            <div className="hero-actions center-actions">
              <a
                className="btn btn-primary"
                href={waLink(`أهلاً كابتن، أنا ${a.name}. عبّيت استبيان التقييم على الموقع.`)}
                target="_blank"
                rel="noreferrer"
              >
                ابعتلي على واتساب
              </a>
              <Link className="btn btn-ghost" to="/">
                الرجوع للرئيسية
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ---------- الفورم ---------- */
  return (
    <section className="section assess">
      <div className="container narrow" ref={topRef}>
        <h1 className="assess-title">تقييمك المجاني</h1>
        <p className="sub center">
          كل ما تجاوب بدقة أكتر، الخطة هتبقى أنسب ليك. بياناتك سرية وبتوصل ليا أنا بس.
        </p>

        <div className="progress" aria-label={`الخطوة ${step + 1} من ${STEPS.length}`}>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
            />
          </div>
          <ol className="progress-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className={i === step ? "current" : i < step ? "past" : ""}>
                <span className="dot">{i < step ? "✓" : i + 1}</span>
                <span className="name">{s.title}</span>
              </li>
            ))}
          </ol>
        </div>

        <form className="card wizard" onSubmit={submit} noValidate>
          <h2 className="step-title">
            {step + 1}. {STEPS[step].title}
          </h2>

          {/* ================= 1: بياناتك ================= */}
          {step === 0 && (
            <>
              <Field id="name" label="اسمك" required error={errors.name}>
                <TextInput value={a.name} onChange={set("name")} autoComplete="name" />
              </Field>
              <Field
                id="phone"
                label="رقم الموبايل"
                hint="عشان أتواصل معاك بالخطة (يفضل رقم عليه واتساب)"
                required
                error={errors.phone}
              >
                <TextInput
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={a.phone}
                  onChange={set("phone")}
                />
              </Field>
              <Field id="email" label="الإيميل (اختياري)" error={errors.email}>
                <TextInput
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={a.email}
                  onChange={set("email")}
                />
              </Field>

              <div className="row-3">
                <Field id="age" label="السن" required error={errors.age}>
                  <TextInput type="number" inputMode="numeric" value={a.age} onChange={set("age")} />
                </Field>
                <Field id="height" label="الطول (سم)" required error={errors.height}>
                  <TextInput
                    type="number"
                    inputMode="numeric"
                    value={a.height}
                    onChange={set("height")}
                  />
                </Field>
                <Field id="weight" label="الوزن الحالي (كجم)" required error={errors.weight}>
                  <TextInput
                    type="number"
                    inputMode="decimal"
                    value={a.weight}
                    onChange={set("weight")}
                  />
                </Field>
              </div>

              <Field id="goal" label="إيه هدفك الأساسي؟" required error={errors.goal}>
                <ChipGroup
                  options={["تخسيس", "بناء عضل", "لياقة عامة", "تأهيل بعد إصابة", "هدف تاني"]}
                  value={a.goal}
                  onChange={set("goal")}
                />
              </Field>
              <Field id="timeframe" label="الإطار الزمني المستهدف">
                <ChipGroup
                  options={["شهر", "3 شهور", "6 شهور", "سنة", "مفتوح"]}
                  value={a.timeframe}
                  onChange={set("timeframe")}
                />
              </Field>
            </>
          )}

          {/* ================= 2: التمرين ================= */}
          {step === 1 && (
            <>
              <Field id="place" label="هتتمرن فين؟" required error={errors.place}>
                <ChipGroup
                  options={["في الجيم", "في البيت", "الاتنين"]}
                  value={a.place}
                  onChange={set("place")}
                />
              </Field>
              <Field
                id="days"
                label="هتتمرن أنهي أيام في الأسبوع؟"
                hint="تقدر تختار أكتر من يوم"
                required
                error={errors.days}
              >
                <ChipGroup multi options={DAYS} value={a.days} onChange={set("days")} />
              </Field>
              <Field label="إمتى في اليوم؟">
                <ChipGroup
                  options={["الصبح بدري", "الظهر", "العصر", "بالليل"]}
                  value={a.trainTime}
                  onChange={set("trainTime")}
                />
              </Field>

              <Field label="هل دي أول مرة تنزل جيم؟">
                <YesNo value={a.firstGym} onChange={set("firstGym")} yes="أيوه، أول مرة" no="لأ، نزلت قبل كده" />
              </Field>
              <Follow show={a.firstGym === "no"}>
                <Field label="إيه سبب التوقف؟">
                  <TextInput value={a.gymStopReason} onChange={set("gymStopReason")} />
                </Field>
                <Field label="بقالك قد إيه مبطل؟">
                  <TextInput
                    value={a.gymStopDuration}
                    onChange={set("gymStopDuration")}
                    placeholder="مثال: 6 شهور"
                  />
                </Field>
              </Follow>

              <Field label="هل تابعت مع كوتش قبل كده؟">
                <YesNo value={a.hadCoach} onChange={set("hadCoach")} />
              </Field>
              <Follow show={a.hadCoach === "yes"}>
                <Field label="ليه سبت المتابعة؟">
                  <TextInput value={a.coachLeaveReason} onChange={set("coachLeaveReason")} />
                </Field>
              </Follow>

              <Field label="مستوى خبرتك في التمارين الأساسية">
                <ChipGroup
                  options={["مبتدئ", "متوسط", "متقدم"]}
                  value={a.experience}
                  onChange={set("experience")}
                />
              </Field>
            </>
          )}

          {/* ================= 3: نمط حياتك ================= */}
          {step === 2 && (
            <>
              <Field label="إيه طبيعة يومك؟">
                <ChipGroup
                  options={["شغل", "دراسة", "الاتنين", "مفيش"]}
                  value={a.dayType}
                  onChange={set("dayType")}
                />
              </Field>
              <Field label="ساعات الشغل/الدراسة في اليوم">
                <TextInput
                  value={a.workHours}
                  onChange={set("workHours")}
                  placeholder="مثال: من 9 لـ 5"
                />
              </Field>
              <Field label="مستوى حركتك في اليوم">
                <ChipGroup
                  options={["قليل (قاعد أغلب اليوم)", "متوسط", "عالي (واقف/ماشي كتير)"]}
                  value={a.activity}
                  onChange={set("activity")}
                />
              </Field>
              <Field label="نوع المجهود">
                <ChipGroup
                  options={["ذهني", "بدني", "الاتنين"]}
                  value={a.effort}
                  onChange={set("effort")}
                />
              </Field>

              <div className="row-2">
                <Field label="بتنام كام ساعة تقريباً؟">
                  <TextInput
                    type="number"
                    inputMode="decimal"
                    value={a.sleepHours}
                    onChange={set("sleepHours")}
                  />
                </Field>
                <Field label="نومك">
                  <ChipGroup
                    options={["منتظم", "متقطع"]}
                    value={a.sleepRegular}
                    onChange={set("sleepRegular")}
                  />
                </Field>
              </div>

              <Field label="مستوى الضغط النفسي حالياً">
                <Slider
                  value={a.stress}
                  onChange={set("stress")}
                  minLabel="هادي جداً"
                  maxLabel="ضغط عالي جداً"
                />
              </Field>
              <Field label="هل بتدخن؟">
                <YesNo value={a.smoker} onChange={set("smoker")} />
              </Field>
            </>
          )}

          {/* ================= 4: الأكل ================= */}
          {step === 3 && (
            <>
              <Field
                label="وصف يوم أكل عادي ليك"
                hint="فطار، غداء، عشاء، سناكس"
              >
                <TextArea rows={4} value={a.typicalDay} onChange={set("typicalDay")} />
              </Field>
              <Field label="بتاكل من بره كام مرة في الأسبوع؟">
                <TextInput
                  type="number"
                  inputMode="numeric"
                  value={a.eatOut}
                  onChange={set("eatOut")}
                />
              </Field>
              <Field label="الأكل اللي بتحبه ومش بتزهق منه">
                <TextArea value={a.likes} onChange={set("likes")} />
              </Field>
              <Field label="الأكل اللي مش بتحبه أو عندك منه حساسية">
                <TextArea value={a.dislikes} onChange={set("dislikes")} />
              </Field>

              <div className="row-2">
                <Field label="المية في اليوم (لتر تقريباً)">
                  <TextInput
                    type="number"
                    inputMode="decimal"
                    value={a.water}
                    onChange={set("water")}
                  />
                </Field>
                <Field label="مشروباتك بسكر ولا من غير؟">
                  <ChipGroup
                    options={["سكر عادي", "دايت/من غير سكر", "الاتنين"]}
                    value={a.sugarDrinks}
                    onChange={set("sugarDrinks")}
                  />
                </Field>
              </div>
              <Field label="القهوة والشاي ومشروبات الطاقة" hint="كام كوب في اليوم من كل نوع">
                <TextInput value={a.drinks} onChange={set("drinks")} />
              </Field>

              <Field label="الأدوات المتاحة لتجهيز الأكل" hint="تقدر تختار أكتر من واحدة">
                <ChipGroup
                  multi
                  options={["ميزان أكل", "Air Fryer", "ميكروويف", "فرن", "مفيش حاجة منهم"]}
                  value={a.tools}
                  onChange={set("tools")}
                />
              </Field>
              <Field label="ميزانية الأكل والمكملات">
                <ChipGroup
                  options={["محدودة", "متوسطة", "مفتوحة"]}
                  value={a.budget}
                  onChange={set("budget")}
                />
              </Field>
            </>
          )}

          {/* ================= 5: الصحة والالتزام ================= */}
          {step === 4 && (
            <>
              <p className="privacy-note">
                الأسئلة دي بتساعدني أصمم لك برنامج آمن. إجاباتك بتوصل ليا أنا بس ومش بتتشارك مع أي حد.
              </p>

              <Field label="هل عندك أمراض مزمنة أو مشاكل في الهضم؟">
                <YesNo value={a.health} onChange={set("health")} />
              </Field>
              <Follow show={a.health === "yes"}>
                <Field label="اكتب التفاصيل">
                  <TextArea value={a.healthDetails} onChange={set("healthDetails")} />
                </Field>
              </Follow>

              <Field label="هل بتاخد أدوية أو مكملات؟" hint="اكتب الأسماء لو فيه">
                <TextArea value={a.meds} onChange={set("meds")} />
              </Field>

              <Field label="هل عندك إصابات حالية أو سابقة، أو تمارين معينة بتسبب ألم أو خوف؟">
                <YesNo value={a.injury} onChange={set("injury")} />
              </Field>
              <Follow show={a.injury === "yes"}>
                <Field label="اكتب التفاصيل">
                  <TextArea value={a.injuryDetails} onChange={set("injuryDetails")} />
                </Field>
              </Follow>

              <Field label="من 1 لـ 10، جاهز تلتزم قد إيه؟">
                <Slider
                  value={a.commitment}
                  onChange={set("commitment")}
                  minLabel="مش متأكد"
                  maxLabel="ملتزم 100%"
                />
              </Field>

              <Field label="أي تفاصيل إضافية حابب تقولها">
                <TextArea rows={4} value={a.notes} onChange={set("notes")} />
              </Field>

              <Field id="consent" error={errors.consent}>
                <label className="consent">
                  <input
                    type="checkbox"
                    checked={a.consent}
                    onChange={(e) => set("consent")(e.target.checked)}
                  />
                  <span>
                    موافق إن بياناتي، بما فيها المعلومات الصحية، تتبعت للكابتن عشان يجهز لي الخطة.
                  </span>
                </label>
              </Field>
            </>
          )}

          {status === "error" && (
            <div className="alert" role="alert">
              <strong>حصلت مشكلة في الإرسال.</strong>
              <span>
                إجاباتك محفوظة عندك، حاول تاني بعد شوية، أو كلمني على واتساب مباشرة.
              </span>
              <a
                className="btn btn-ghost"
                href={waLink("أهلاً كابتن، حاولت أبعت استبيان التقييم من الموقع ومعرفتش")}
                target="_blank"
                rel="noreferrer"
              >
                واتساب
              </a>
            </div>
          )}

          <div className="wizard-nav">
            {step > 0 ? (
              <button type="button" className="btn btn-ghost" onClick={back} disabled={status === "sending"}>
                السابق
              </button>
            ) : (
              <span />
            )}

            {isLast ? (
              <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
                {status === "sending" ? "جاري الإرسال..." : "إرسال التقييم"}
              </button>
            ) : (
              <button type="button" className="btn btn-primary" onClick={next}>
                التالي
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
