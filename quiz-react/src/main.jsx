import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const root = document.getElementById("root");

function showStartupError(error) {
  console.error(error);

  if (!root) return;

  root.innerHTML = `
    <main style="min-height: 100vh; display: grid; place-items: center; padding: 24px; font-family: Arial, sans-serif; background: #f8fafc; color: #0f172a;">
      <section style="max-width: 720px; width: 100%; border: 1px solid #e2e8f0; border-radius: 12px; background: white; padding: 24px; box-shadow: 0 20px 50px -30px rgba(15, 23, 42, 0.35);">
        <p style="margin: 0 0 8px; color: #dc2626; font-weight: 700;">React startup failed</p>
        <h1 style="margin: 0 0 12px; font-size: 28px;">The app could not render.</h1>
        <pre style="white-space: pre-wrap; overflow-wrap: anywhere; background: #0f172a; color: #e2e8f0; border-radius: 8px; padding: 16px;">${String(error?.stack || error?.message || error)}</pre>
      </section>
    </main>
  `;
}

window.addEventListener("error", event => showStartupError(event.error || event.message));
window.addEventListener("unhandledrejection", event => showStartupError(event.reason));

try {
  if (!root) {
    throw new Error("Missing #root element in index.html.");
  }

  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} catch (error) {
  showStartupError(error);
}
