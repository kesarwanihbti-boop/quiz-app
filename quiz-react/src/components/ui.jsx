import React from "react";

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const variants = {
    primary: "border-slate-950 bg-slate-950 text-white shadow-soft shadow-slate-950/15 hover:bg-slate-800 dark:border-white dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200",
    secondary: "border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800",
    ghost: "border-transparent bg-transparent text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
    danger: "border-rose-500 bg-rose-500 text-white hover:bg-rose-600"
  };
  const sizes = {
    sm: "min-h-9 px-3 text-sm",
    md: "min-h-11 px-4 text-sm",
    lg: "min-h-12 px-5 text-base"
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg border font-semibold transition focus:outline-none focus:ring-4 focus:ring-blue-500/15 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Card({ children, className = "", ...props }) {
  return (
    <div
      className={`rounded-lg border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function MetricCard({ accent = "blue", icon: Icon, label, value, detail }) {
  const accents = {
    blue: "border-blue-100 bg-blue-50 text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/15 dark:text-blue-200",
    emerald: "border-emerald-100 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/15 dark:text-emerald-200",
    violet: "border-violet-100 bg-violet-50 text-violet-700 dark:border-violet-500/20 dark:bg-violet-500/15 dark:text-violet-200",
    amber: "border-amber-100 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/15 dark:text-amber-200",
    rose: "border-rose-100 bg-rose-50 text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/15 dark:text-rose-200"
  };
  const cardAccents = {
    blue: "border-blue-100 bg-gradient-to-r from-blue-50 via-white to-white dark:border-blue-500/25 dark:from-blue-500/15 dark:via-slate-900 dark:to-slate-900",
    emerald: "border-emerald-100 bg-gradient-to-r from-emerald-50 via-white to-white dark:border-emerald-500/25 dark:from-emerald-500/15 dark:via-slate-900 dark:to-slate-900",
    violet: "border-violet-100 bg-gradient-to-r from-violet-50 via-white to-white dark:border-violet-500/25 dark:from-violet-500/15 dark:via-slate-900 dark:to-slate-900",
    amber: "border-amber-100 bg-gradient-to-r from-amber-50 via-white to-white dark:border-amber-500/25 dark:from-amber-500/15 dark:via-slate-900 dark:to-slate-900",
    rose: "border-rose-100 bg-gradient-to-r from-rose-50 via-white to-white dark:border-rose-500/25 dark:from-rose-500/15 dark:via-slate-900 dark:to-slate-900"
  };
  const rails = {
    blue: "bg-blue-500",
    emerald: "bg-emerald-500",
    violet: "bg-violet-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500"
  };

  return (
    <Card className={`relative overflow-hidden p-3 shadow-[0_14px_34px_-28px_rgba(15,23,42,0.7)] backdrop-blur ${cardAccents[accent] || cardAccents.blue}`}>
      <span className={`absolute inset-y-0 left-0 w-1 ${rails[accent] || rails.blue}`} />
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">{label}</p>
          <p className="text-base font-black leading-tight text-slate-950 dark:text-white">{value}</p>
          {detail ? <p className="mt-0.5 text-[11px] font-medium leading-4 text-slate-500 dark:text-slate-400">{detail}</p> : null}
        </div>
        {Icon ? (
          <span className={`rounded-md border p-1.5 ${accents[accent] || accents.blue}`}>
            <Icon size={15} />
          </span>
        ) : null}
      </div>
    </Card>
  );
}

export function Modal({ title, description, children, actions }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/45 px-4 backdrop-blur-sm">
      <div
        className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        <h2 className="text-xl font-black text-slate-950 dark:text-white">{title}</h2>
        {description ? <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{description}</p> : null}
        {children ? <div className="mt-5">{children}</div> : null}
        {actions ? <div className="mt-6 flex flex-wrap justify-end gap-3">{actions}</div> : null}
      </div>
    </div>
  );
}

export function SectionTag({ children }) {
  return (
    <span className="rounded-full border border-blue-100 bg-white/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-blue-700 shadow-sm dark:border-blue-500/20 dark:bg-blue-500/15 dark:text-blue-200">
      {children}
    </span>
  );
}
