import { useId } from "react";

export function Field({ label, hint, error, required, children, id }) {
  return (
    <div className={`q ${error ? "has-error" : ""}`} data-field={id}>
      <div className="q-label">
        {label}
        {required && <span className="req"> *</span>}
      </div>
      {hint && <div className="q-hint">{hint}</div>}
      {children}
      {error && (
        <div className="q-error" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}

export function TextInput({ value, onChange, label, ...rest }) {
  const id = useId();
  return (
    <input
      id={id}
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      {...rest}
    />
  );
}

export function TextArea({ value, onChange, rows = 3, ...rest }) {
  return <textarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)} {...rest} />;
}

// اختيار واحد أو أكتر على شكل أزرار
export function ChipGroup({ options, value, onChange, multi = false }) {
  const isOn = (o) => (multi ? value.includes(o) : value === o);

  const toggle = (o) => {
    if (multi) {
      onChange(value.includes(o) ? value.filter((v) => v !== o) : [...value, o]);
    } else {
      onChange(value === o ? "" : o);
    }
  };

  return (
    <div className="chips" role={multi ? "group" : "radiogroup"}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          className={`chip ${isOn(o) ? "on" : ""}`}
          aria-pressed={isOn(o)}
          onClick={() => toggle(o)}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export function YesNo({ value, onChange, yes = "أيوه", no = "لأ" }) {
  return (
    <div className="chips" role="radiogroup">
      {[
        ["yes", yes],
        ["no", no],
      ].map(([v, label]) => (
        <button
          key={v}
          type="button"
          className={`chip ${value === v ? "on" : ""}`}
          aria-pressed={value === v}
          onClick={() => onChange(value === v ? "" : v)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function Slider({ value, onChange, min = 1, max = 10, minLabel, maxLabel }) {
  return (
    <div className="slider">
      <div className="slider-value">{value}</div>
      <input
        type="range"
        min={min}
        max={max}
        step="1"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
      />
      <div className="slider-ends">
        <span>{minLabel ?? min}</span>
        <span>{maxLabel ?? max}</span>
      </div>
    </div>
  );
}

// سؤال فرعي بيظهر حسب إجابة سؤال تاني
export function Follow({ show, children }) {
  if (!show) return null;
  return <div className="follow">{children}</div>;
}
