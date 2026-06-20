import { ArrowLeft, ArrowRight, Mail, Sparkles, UserRound } from "lucide-react";
import React, { useState } from "react";
import { isFirebaseConfigured, signInWithGoogle } from "../lib/firebaseAuth.js";
import { Button, Card } from "./ui.jsx";

export default function LoginPage({ onBack, onContinue }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "Graduate Trainee"
  });
  const [authError, setAuthError] = useState("");
  const firebaseReady = isFirebaseConfigured();

  const continueWithCandidate = details => {
    onContinue({
      role: form.role,
      ...details
    });
  };

  const submit = event => {
    event.preventDefault();
    const name = form.name.trim();

    if (name.length < 3) {
      alert("Enter a valid candidate name.");
      return;
    }

    continueWithCandidate({
      ...form,
      name,
      email: form.email.trim() || "candidate@example.com",
      authProvider: "manual"
    });
  };

  const handleGoogleLogin = async () => {
    setAuthError("");

    try {
      const result = await signInWithGoogle();
      const user = result.user;
      continueWithCandidate({
        name: form.name.trim() || user.displayName || "Candidate",
        email: user.email || form.email.trim() || "candidate@example.com",
        authProvider: "google",
        firebaseUid: user.uid
      });
    } catch (error) {
      setAuthError(error.message || "Google login failed. Check Firebase setup and authorized domains.");
    }
  };

  return (
    <main className="login-shell min-h-screen overflow-hidden px-4 py-6 text-slate-950 dark:text-white sm:px-6">
      <div className="login-ambient" aria-hidden="true">
        <span className="login-ambient__grid" />
        <span className="login-ambient__arc login-ambient__arc--one" />
        <span className="login-ambient__arc login-ambient__arc--two" />
      </div>

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-3rem)] max-w-5xl items-center gap-8 lg:grid-cols-[0.85fr_1fr]">
        <div className="max-w-xl">
          <Button className="rounded-full px-2.5" size="sm" variant="ghost" onClick={onBack}><ArrowLeft size={16} /> Back</Button>
          <div className="mt-8">
            <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-slate-950 text-white shadow-2xl shadow-blue-500/20 ring-1 ring-white/60 dark:bg-white dark:text-slate-950">
              <Sparkles size={24} />
            </div>
            <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:whitespace-nowrap lg:text-[2.25rem]">Start your skill assessment.</h1>
          </div>
        </div>

        <Card className="mx-auto w-full max-w-[30rem] border-white/80 bg-white/90 p-5 shadow-2xl shadow-slate-900/10 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/80 sm:p-6">
          <form onSubmit={submit}>
            <div className="mb-5 flex justify-center">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-500 text-white shadow-lg shadow-blue-500/20">
                <UserRound size={21} />
              </span>
            </div>

            <div className="grid gap-4">
              <label className="block">
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Candidate name</span>
                <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 transition focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-500/10 dark:border-slate-800 dark:bg-slate-950/80">
                  <UserRound className="text-slate-400" size={18} />
                  <input
                    className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                    onChange={event => setForm(current => ({ ...current, name: event.target.value }))}
                    placeholder="e.g. Kesar Kumar"
                    value={form.name}
                  />
                </div>
              </label>

              <label className="block">
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Email</span>
                <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 transition focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-500/10 dark:border-slate-800 dark:bg-slate-950/80">
                  <Mail className="text-slate-400" size={18} />
                  <input
                    className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                    onChange={event => setForm(current => ({ ...current, email: event.target.value }))}
                    placeholder="candidate@email.com"
                    type="email"
                    value={form.email}
                  />
                </div>
              </label>

              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                  <span className="text-xs font-black uppercase tracking-wide text-slate-400">Other login options</span>
                  <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                </div>

                <button
                  disabled={!firebaseReady}
                  onClick={handleGoogleLogin}
                  className="mt-3 flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-sm font-black transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:shadow-soft dark:border-slate-800 dark:bg-slate-950/80 dark:hover:bg-blue-500/10"
                  type="button"
                >
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-base font-black text-blue-600 shadow-sm">G</span>
                  Login with Google
                </button>

                {!firebaseReady ? (
                  <p className="mt-3 rounded-xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-100">
                    Add Firebase config in <span className="font-black">quiz-react/.env</span> to enable Google login.
                  </p>
                ) : null}

                {authError ? (
                  <p className="mt-3 rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 dark:bg-rose-500/15 dark:text-rose-100">
                    {authError}
                  </p>
                ) : null}
              </div>
            </div>

            <Button className="mt-5 w-full rounded-xl" size="md" type="submit">
              Continue to Instructions <ArrowRight size={18} />
            </Button>
          </form>
        </Card>
      </div>
    </main>
  );
}
