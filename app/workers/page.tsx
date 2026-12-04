import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find moving gigs in Albany",
  description: "Create a CarryLocal worker account and apply for moving, loading, and lifting jobs in Albany.",
};

export default function Workers() {
  return (
    <main className="launch-page">
      <p className="launch-eyebrow">Albany, NY</p>
      <h1>Find local moving gigs</h1>
      <p className="launch-intro">Choose jobs that fit your availability. Check the scope, location, and proposed pay before you apply.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link className="launch-primary" href="/signup">Create a worker account</Link>
        <Link className="launch-secondary" href="/jobs">Browse job listings</Link>
      </div>
      <div className="launch-grid">
        <section className="launch-card"><h2>Set up your profile</h2><p>Tell hirers about your experience, skills, and service area.</p><Link href="/worker">Open worker profile</Link></section>
        <section className="launch-card"><h2>Apply and follow up</h2><p>Use your dashboard to track applications and active bookings.</p><Link href="/worker/dashboard">Open worker dashboard</Link></section>
        <section className="launch-card"><h2>Keep jobs handy</h2><p>Install CarryLocal from your browser and open it from your home screen.</p><Link href="/get-app">Install the app</Link></section>
        <section className="launch-card"><h2>Agree on pay before you start</h2><p>CarryLocal does not collect payments or issue payouts. Agree with the hirer on the amount and payment method before accepting work.</p></section>
      </div>
    </main>
  );
}
