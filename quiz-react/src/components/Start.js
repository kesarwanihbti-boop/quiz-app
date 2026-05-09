import { useState } from "react";

const buildStartStyles = darkMode => ({
  section: {
    borderRadius: "16px",
    border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`,
    background: darkMode ? "#0f172a" : "#ffffff",
    color: darkMode ? "#f1f5f9" : "#020617",
    padding: "clamp(24px, 4vw, 32px)",
    boxShadow: "0 20px 25px -5px rgba(15, 23, 42, .14), 0 8px 10px -6px rgba(15, 23, 42, .14)"
  },
  label: {
    margin: 0,
    color: darkMode ? "#a5b4fc" : "#4f46e5",
    fontSize: "14px",
    lineHeight: "20px",
    fontWeight: 800,
    letterSpacing: "0.18em",
    textTransform: "uppercase"
  },
  heading: {
    margin: "8px 0 0",
    fontSize: "clamp(28px, 5vw, 36px)",
    lineHeight: 1.15,
    fontWeight: 800,
    letterSpacing: 0
  },
  description: {
    margin: "8px 0 0",
    color: darkMode ? "#94a3b8" : "#64748b",
    fontSize: "16px",
    lineHeight: "24px"
  },
  form: {
    marginTop: "24px",
    display: "flex",
    gap: "12px",
    flexWrap: "wrap"
  },
  input: {
    minHeight: "48px",
    flex: "1 1 260px",
    borderRadius: "12px",
    border: `1px solid ${darkMode ? "#334155" : "#cbd5e1"}`,
    background: darkMode ? "#020617" : "#ffffff",
    color: darkMode ? "#ffffff" : "#020617",
    padding: "0 16px",
    fontSize: "16px",
    outline: "none"
  },
  button: {
    minHeight: "48px",
    borderRadius: "12px",
    border: "1px solid #4f46e5",
    background: "#4f46e5",
    color: "#ffffff",
    padding: "0 24px",
    fontSize: "16px",
    fontWeight: 800,
    boxShadow: "0 10px 15px -3px rgba(79, 70, 229, .2), 0 4px 6px -4px rgba(79, 70, 229, .2)",
    cursor: "pointer"
  }
});

export default function Start({ darkMode, setPlayer }) {
  const [name, setName] = useState("");
  const styles = buildStartStyles(darkMode);

  const startQuiz = () => {
    const trimmedName = name.trim();

    if (trimmedName.length < 3) {
      alert("Enter valid name");
      return;
    }

    setPlayer(trimmedName);
  };

  return (
    <section className="rounded-2xl bg-white p-6 text-slate-950 shadow-xl ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-800 sm:p-8" style={styles.section}>
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300" style={styles.label}>
        Assessment Login
      </p>
      <h2 className="mt-2 text-3xl font-bold" style={styles.heading}>Enter your candidate name</h2>
      <p className="mt-2 text-slate-500 dark:text-slate-400" style={styles.description}>
        Start a timed aptitude assessment with section-wise analysis.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row" style={styles.form}>
        <input
          className="min-h-12 flex-1 rounded-xl border border-slate-300 bg-white px-4 text-base outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
          onChange={e => setName(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter") startQuiz();
          }}
          placeholder="Candidate name"
          style={styles.input}
          value={name}
        />
        <button
          className="min-h-12 rounded-xl bg-indigo-600 px-6 font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
          onClick={startQuiz}
          style={styles.button}
        >
          Start Test
        </button>
      </div>
    </section>
  );
}
