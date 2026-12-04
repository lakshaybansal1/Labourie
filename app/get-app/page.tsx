"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type InstallEvent = Event & {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export default function GetApp() {
  const [prompt, setPrompt] = useState<InstallEvent | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    function onReady(event: Event) {
      event.preventDefault();
      setPrompt(event as InstallEvent);
    }
    function onInstalled() {
      setInstalled(true);
      setPrompt(null);
    }
    setInstalled(window.matchMedia("(display-mode: standalone)").matches);
    window.addEventListener("beforeinstallprompt", onReady);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onReady);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function install() {
    if (!prompt) return;
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === "accepted") setInstalled(true);
    } finally {
      setPrompt(null);
    }
  }

  return (
    <main className="launch-page">
      <p className="launch-eyebrow">CarryLocal on your phone</p>
      <h1>Get the CarryLocal app</h1>
      <p className="launch-intro">Open jobs, applications, and bookings from your home screen. The app uses the same account as the website.</p>
      {installed ? <p role="status" className="launch-card mt-6">You’re using the CarryLocal app.</p> : prompt ? (
        <button className="launch-primary mt-6" type="button" onClick={() => void install().catch(() => {})}>Install CarryLocal</button>
      ) : null}
      <div className="launch-grid">
        <section className="launch-card"><h2>iPhone</h2><p>Open this page in Safari. Tap Share, then Add to Home Screen.</p></section>
        <section className="launch-card"><h2>Android</h2><p>Open this page in Chrome. Open the browser menu and choose Install app or Add to Home screen.</p></section>
      </div>
      <Link className="launch-primary mt-6" href="/jobs">Browse moving jobs</Link>
    </main>
  );
}
