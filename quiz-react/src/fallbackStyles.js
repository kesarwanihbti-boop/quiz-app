const fallbackCss = `
*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

button,
input {
  font: inherit;
}

button {
  cursor: pointer;
}

.min-h-screen { min-height: 100vh; }
.min-h-12 { min-height: 3rem; }
.min-h-14 { min-height: 3.5rem; }
.min-h-\\[22rem\\] { min-height: 22rem; }
.min-h-\\[calc\\(100vh-3rem\\)\\] { min-height: calc(100vh - 3rem); }
.h-full { height: 100%; }
.h-24 { height: 6rem; }
.h-16 { height: 4rem; }
.h-3 { height: .75rem; }
.h-2 { height: .5rem; }
.h-1\\/6 { height: 16.666667%; }
.h-2\\/6 { height: 33.333333%; }
.h-3\\/6 { height: 50%; }
.h-4\\/6 { height: 66.666667%; }
.h-5\\/6 { height: 83.333333%; }
.w-full { width: 100%; }
.w-auto { width: auto; }
.w-3 { width: .75rem; }
.max-w-6xl { max-width: 72rem; }
.max-h-64 { max-height: 16rem; }
.mx-auto { margin-left: auto; margin-right: auto; }
.mt-1 { margin-top: .25rem; }
.mt-2 { margin-top: .5rem; }
.mt-3 { margin-top: .75rem; }
.mt-4 { margin-top: 1rem; }
.mt-5 { margin-top: 1.25rem; }
.mt-6 { margin-top: 1.5rem; }
.flex { display: flex; }
.grid { display: grid; }
.hidden { display: none; }
.flex-1 { flex: 1 1 0%; }
.flex-col { flex-direction: column; }
.flex-wrap { flex-wrap: wrap; }
.items-center { align-items: center; }
.items-end { align-items: flex-end; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.gap-1 { gap: .25rem; }
.gap-2 { gap: .5rem; }
.gap-3 { gap: .75rem; }
.gap-4 { gap: 1rem; }
.gap-5 { gap: 1.25rem; }
.grid-cols-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); }
.grid-cols-10 { grid-template-columns: repeat(10, minmax(0, 1fr)); }
.aspect-square { aspect-ratio: 1 / 1; }
.space-y-2 > :not([hidden]) ~ :not([hidden]) { margin-top: .5rem; }
.space-y-4 > :not([hidden]) ~ :not([hidden]) { margin-top: 1rem; }
.overflow-hidden { overflow: hidden; }
.overflow-y-auto { overflow-y: auto; }
.rounded-md { border-radius: .375rem; }
.rounded-lg { border-radius: .5rem; }
.rounded-xl { border-radius: .75rem; }
.rounded-2xl { border-radius: 1rem; }
.rounded-full { border-radius: 9999px; }
.border { border-width: 1px; border-style: solid; }
.border-t { border-top-width: 1px; border-top-style: solid; }
.border-slate-200 { border-color: #e2e8f0; }
.border-slate-300 { border-color: #cbd5e1; }
.border-emerald-500 { border-color: #10b981; }
.bg-white { background-color: #fff; }
.bg-slate-50 { background-color: #f8fafc; }
.bg-slate-100 { background-color: #f1f5f9; }
.bg-slate-200 { background-color: #e2e8f0; }
.bg-indigo-100 { background-color: #e0e7ff; }
.bg-indigo-600 { background-color: #4f46e5; }
.bg-emerald-50 { background-color: #ecfdf5; }
.bg-emerald-500 { background-color: #10b981; }
.bg-rose-100 { background-color: #ffe4e6; }
.bg-rose-500 { background-color: #f43f5e; }
.bg-amber-100 { background-color: #fef3c7; }
.bg-amber-400 { background-color: #fbbf24; }
.p-1 { padding: .25rem; }
.p-3 { padding: .75rem; }
.p-5 { padding: 1.25rem; }
.p-6 { padding: 1.5rem; }
.p-8 { padding: 2rem; }
.px-3 { padding-left: .75rem; padding-right: .75rem; }
.px-4 { padding-left: 1rem; padding-right: 1rem; }
.px-5 { padding-left: 1.25rem; padding-right: 1.25rem; }
.px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
.py-1 { padding-top: .25rem; padding-bottom: .25rem; }
.py-2 { padding-top: .5rem; padding-bottom: .5rem; }
.py-3 { padding-top: .75rem; padding-bottom: .75rem; }
.py-6 { padding-top: 1.5rem; padding-bottom: 1.5rem; }
.pt-4 { padding-top: 1rem; }
.pr-1 { padding-right: .25rem; }
.text-left { text-align: left; }
.text-center { text-align: center; }
.text-xs { font-size: .75rem; line-height: 1rem; }
.text-sm { font-size: .875rem; line-height: 1.25rem; }
.text-base { font-size: 1rem; line-height: 1.5rem; }
.text-lg { font-size: 1.125rem; line-height: 1.75rem; }
.text-xl { font-size: 1.25rem; line-height: 1.75rem; }
.text-2xl { font-size: 1.5rem; line-height: 2rem; }
.text-3xl { font-size: 1.875rem; line-height: 2.25rem; }
.text-5xl { font-size: 3rem; line-height: 1; }
.font-semibold { font-weight: 600; }
.font-bold { font-weight: 700; }
.font-black { font-weight: 900; }
.uppercase { text-transform: uppercase; }
.tracking-tight { letter-spacing: -.025em; }
.tracking-\\[0\\.18em\\] { letter-spacing: .18em; }
.leading-tight { line-height: 1.25; }
.text-white { color: #fff; }
.text-slate-950 { color: #020617; }
.text-slate-900 { color: #0f172a; }
.text-slate-800 { color: #1e293b; }
.text-slate-700 { color: #334155; }
.text-slate-600 { color: #475569; }
.text-slate-500 { color: #64748b; }
.text-indigo-600 { color: #4f46e5; }
.text-indigo-700 { color: #4338ca; }
.text-emerald-800 { color: #065f46; }
.text-rose-700 { color: #be123c; }
.text-amber-800 { color: #92400e; }
.text-amber-950 { color: #451a03; }
.shadow-sm { box-shadow: 0 1px 2px rgba(15, 23, 42, .08); }
.shadow-lg { box-shadow: 0 10px 15px -3px rgba(15, 23, 42, .15), 0 4px 6px -4px rgba(15, 23, 42, .15); }
.shadow-xl { box-shadow: 0 20px 25px -5px rgba(15, 23, 42, .14), 0 8px 10px -6px rgba(15, 23, 42, .14); }
.shadow-indigo-600\\/20 { box-shadow: 0 10px 15px -3px rgba(79, 70, 229, .2), 0 4px 6px -4px rgba(79, 70, 229, .2); }
.ring-1 { box-shadow: 0 0 0 1px var(--ring-color, #e2e8f0), 0 20px 25px -5px rgba(15, 23, 42, .14); }
.ring-2 { box-shadow: 0 0 0 2px var(--ring-color, #6366f1); }
.ring-slate-200 { --ring-color: #e2e8f0; }
.ring-indigo-500 { --ring-color: #6366f1; }
.ring-offset-2 { outline-offset: 2px; }
.outline-none { outline: 2px solid transparent; outline-offset: 2px; }
.transition,
.transition-colors { transition: color .15s, background-color .15s, border-color .15s, box-shadow .15s, transform .15s, opacity .15s; }
.duration-300 { transition-duration: .3s; }
.hover\\:bg-slate-50:hover { background-color: #f8fafc; }
.hover\\:bg-slate-200:hover { background-color: #e2e8f0; }
.hover\\:bg-indigo-50:hover { background-color: #eef2ff; }
.hover\\:bg-indigo-700:hover { background-color: #4338ca; }
.hover\\:bg-amber-200:hover { background-color: #fde68a; }
.hover\\:border-indigo-300:hover { border-color: #a5b4fc; }
.focus\\:border-indigo-500:focus { border-color: #6366f1; }
.focus\\:ring-4:focus { box-shadow: 0 0 0 4px rgba(99, 102, 241, .15); }
.disabled\\:cursor-not-allowed:disabled { cursor: not-allowed; }
.disabled\\:opacity-40:disabled { opacity: .4; }
.dark .dark\\:bg-slate-950 { background-color: #020617; }
.dark .dark\\:bg-slate-900 { background-color: #0f172a; }
.dark .dark\\:bg-slate-800 { background-color: #1e293b; }
.dark .dark\\:bg-indigo-300 { background-color: #a5b4fc; }
.dark .dark\\:bg-indigo-500\\/15 { background-color: rgba(99, 102, 241, .15); }
.dark .dark\\:bg-emerald-500\\/15 { background-color: rgba(16, 185, 129, .15); }
.dark .dark\\:bg-rose-500\\/15 { background-color: rgba(244, 63, 94, .15); }
.dark .dark\\:bg-amber-500\\/15 { background-color: rgba(245, 158, 11, .15); }
.dark .dark\\:hover\\:bg-slate-800:hover { background-color: #1e293b; }
.dark .dark\\:hover\\:bg-indigo-500\\/10:hover { background-color: rgba(99, 102, 241, .1); }
.dark .dark\\:hover\\:bg-amber-500\\/25:hover { background-color: rgba(245, 158, 11, .25); }
.dark .dark\\:text-white { color: #fff; }
.dark .dark\\:text-slate-100 { color: #f1f5f9; }
.dark .dark\\:text-slate-200 { color: #e2e8f0; }
.dark .dark\\:text-slate-300 { color: #cbd5e1; }
.dark .dark\\:text-slate-400 { color: #94a3b8; }
.dark .dark\\:text-indigo-300 { color: #a5b4fc; }
.dark .dark\\:text-indigo-200 { color: #c7d2fe; }
.dark .dark\\:text-emerald-100 { color: #d1fae5; }
.dark .dark\\:text-rose-200 { color: #fecdd3; }
.dark .dark\\:text-amber-100 { color: #fef3c7; }
.dark .dark\\:border-slate-700 { border-color: #334155; }
.dark .dark\\:border-slate-800 { border-color: #1e293b; }
.dark .dark\\:border-emerald-300 { border-color: #6ee7b7; }
.dark .dark\\:ring-slate-800 { --ring-color: #1e293b; }
.dark .dark\\:placeholder\\:text-slate-500::placeholder { color: #64748b; }
.dark .dark\\:hover\\:border-indigo-400:hover { border-color: #818cf8; }

@media (min-width: 640px) {
  .sm\\:px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
  .sm\\:p-8 { padding: 2rem; }
  .sm\\:text-3xl { font-size: 1.875rem; line-height: 2.25rem; }
  .sm\\:flex-row { flex-direction: row; }
  .sm\\:items-end { align-items: flex-end; }
  .sm\\:justify-between { justify-content: space-between; }
  .sm\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sm\\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}

@media (min-width: 768px) {
  .md\\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

@media (min-width: 1024px) {
  .lg\\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .lg\\:grid-cols-\\[1fr_16rem\\] { grid-template-columns: 1fr 16rem; }
  .lg\\:grid-cols-\\[1fr_1\\.1fr\\] { grid-template-columns: 1fr 1.1fr; }
}
`;

export default function installFallbackStyles() {
  if (document.getElementById("quiz-fallback-styles")) {
    return;
  }

  const style = document.createElement("style");
  style.id = "quiz-fallback-styles";
  style.textContent = fallbackCss;
  document.head.appendChild(style);
}
