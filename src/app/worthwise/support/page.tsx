import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Worthwise Support | Sourav Layek",
  description:
    "Get help with the Worthwise personal finance app: contact details and answers to common questions.",
  alternates: { canonical: "https://souravlayek.com/worthwise/support" },
};

const EMAIL = "contact@souravlayek.com";

export default function WorthwiseSupportPage() {
  return (
    <main className="mt-24 mb-16 px-4 sm:px-6">
      <article className="prose prose-neutral dark:prose-invert mx-auto max-w-3xl prose-headings:scroll-mt-24">
        <h1>Worthwise Support</h1>
        <p>
          Have a question, found a bug or want to suggest something? Email{" "}
          <a href={`mailto:${EMAIL}?subject=Worthwise%20support`}>{EMAIL}</a>.
          For a bug, please include your phone model, the app version (shown at
          the bottom of the More tab) and what you were doing.
        </p>
        <p>
          Please don&apos;t send account numbers, passwords or full financial
          records. They&apos;re never needed to help you.
        </p>

        <h2 id="faq">Common questions</h2>

        <h3>Do I need an account or a bank login?</h3>
        <p>
          No. Worthwise has no sign-up and never connects to your bank. You add
          transactions yourself.
        </p>

        <h3>Where is my data stored?</h3>
        <p>
          On your phone. We never receive it. The{" "}
          <Link href="/worthwise/privacy">privacy policy</Link> has the details.
        </p>

        <h3>How do I save a copy of my data?</h3>
        <p>
          Go to <strong>More → Settings</strong> and export your data as a CSV
          file. Do this before changing phones or uninstalling the app, because
          we can&apos;t recover your data for you.
        </p>

        <h3>Voice quick add isn&apos;t working</h3>
        <p>
          Check that Worthwise is allowed to use the microphone in your
          phone&apos;s settings. On iPhone, also allow speech recognition. You
          can always type the transaction instead.
        </p>

        <h3>I&apos;m not getting reminders</h3>
        <p>
          Turn on reminders in <strong>More → Settings</strong>, then check that
          notifications are allowed for Worthwise in your phone&apos;s settings.
        </p>

        <h3>How do I delete everything?</h3>
        <p>
          Go to <strong>More → Settings → Erase all data</strong>. This
          can&apos;t be undone. If you use a sync server, delete the data there
          separately.
        </p>

        <h3>Does Worthwise give financial advice?</h3>
        <p>
          No. Worthwise helps you record and understand your own money. It
          doesn&apos;t offer financial, investment or tax advice.
        </p>
      </article>
    </main>
  );
}
