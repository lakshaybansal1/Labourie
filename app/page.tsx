"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

const steps = [
  ["Post a moving job", "Describe what needs to move, when you need help, and the proposed pay."],
  ["Review applications", "Workers can browse open jobs and apply. Hirers review applications and choose a worker."],
  ["Manage the booking", "The selected worker and hirer can see the booking details and track the job through completion."],
];

const questions = [
  ["Where are you launching?", "We’re starting in Albany, New York, with moving, lifting, loading, and unloading jobs."],
  ["How does payment work?", "CarryLocal does not take payments or hold funds. Agree on the total, work scope, and payment method before the job starts."],
  ["Who can see my full address?", "The public job board shows the city and state. The job address is available to the people on the booking. Keep private details out of the public job description."],
  ["Does CarryLocal vet workers?", "We don’t currently verify identities or run background checks. Review the application and confirm the scope and equipment needed before meeting."],
];

const primary = "inline-flex rounded-xl bg-amber-300 px-5 py-3 font-bold text-slate-950 hover:bg-amber-200";
const secondary = "inline-flex rounded-xl border border-slate-300 px-5 py-3 font-semibold text-white hover:bg-white/10";

export default function Home() {
  const { data: session } = useSession();
  const dashboard = session?.user?.role === "WORKER" ? "/worker/dashboard" : "/hirer";

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="border-b border-slate-700 bg-slate-950 text-white">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <Link href="/" className="text-2xl font-black tracking-tight">Carry<span className="text-amber-300">Local</span></Link>
          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
            <Link href="/jobs" className="hover:text-amber-300">Browse jobs</Link>
            <a href="#how" className="hover:text-amber-300">How it works</a>
            {session?.user ? (
              <>
                <Link href={dashboard} className="hover:text-amber-300">Dashboard</Link>
                <button type="button" onClick={() => void signOut()} className="hover:text-amber-300">Sign out</button>
              </>
            ) : (
              <Link href="/signin" className="hover:text-amber-300">Sign in</Link>
            )}
          </div>
        </nav>
      </header>

      <main>
        <section className="bg-slate-950 text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[3fr_2fr] md:py-24">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">Albany, New York</p>
              <h1 className="mt-4 max-w-2xl text-5xl font-black leading-none tracking-tight sm:text-7xl">Find local moving help.</h1>
              <p className="mt-5 max-w-lg text-lg text-slate-200">
                Post a job for loading, unloading, or moving heavy items. Looking for work? Browse local jobs and apply.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/post" className={primary}>Post a moving job</Link>
                <Link href="/jobs" className={secondary}>Browse jobs</Link>
              </div>
            </div>
            <aside className="rounded-3xl border border-slate-700 bg-slate-900 p-6 sm:p-8">
              <h2 className="text-xl font-bold">What you can post</h2>
              <ul className="mt-4 space-y-3 text-slate-200">
                <li>Load or unload a moving truck</li>
                <li>Carry furniture up or down stairs</li>
                <li>Move boxes or rearrange heavy items</li>
              </ul>
              <p className="mt-5 border-t border-slate-700 pt-4 text-sm text-slate-300">Include large items, stairs, and any equipment required in the listing.</p>
            </aside>
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">How it works</h2>
          <ol className="mt-7 grid gap-5 md:grid-cols-3">
            {steps.map(([title, detail]) => (
              <li key={title} className="rounded-2xl border border-stone-200 bg-white p-6">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 text-slate-700">{detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-y border-stone-200 bg-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-black tracking-tight">Looking for moving gigs?</h2>
              <p className="mt-3 text-slate-700">Create a worker account, fill out your profile, and apply for jobs that match your availability.</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 md:justify-end">
              <Link href={session?.user ? dashboard : "/signup"} className={primary}>{session?.user ? "Open dashboard" : "Create an account"}</Link>
              <Link href="/workers" className="font-semibold text-slate-900 underline">Explore the worker app</Link>
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Common questions</h2>
          <div className="mt-6 divide-y divide-stone-200 border-y border-stone-200">
            {questions.map(([question, answer]) => (
              <details key={question} className="py-4">
                <summary className="cursor-pointer font-semibold">{question}</summary>
                <p className="mt-2 max-w-2xl text-slate-700">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-700 bg-slate-950 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-5 py-7 text-sm">
          <p>© {new Date().getFullYear()} CarryLocal · Albany, NY</p>
          <div className="flex gap-4">
            <a href="mailto:lakshaybansal655@gmail.com?subject=CarryLocal%20support" className="underline">Contact support</a>
            <a href="#faq" className="underline">FAQ</a>
            <Link href="/jobs" className="underline">Jobs</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
