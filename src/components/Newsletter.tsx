"use client";

// Wired to the Mailchimp list-subscribe endpoint provided by the client.
// Standard Mailchimp embedded-form pattern: plain POST to the /post endpoint,
// target="_blank" so the user isn't navigated away from the site.
//
// The hidden field below (name derived from the `u` and `id` query params in
// the provided URL) is Mailchimp's standard anti-bot honeypot field included
// in every embed snippet it generates — it must stay empty. Recommend
// verifying this against the exact embed code in the Mailchimp dashboard
// (Audience > Signup forms > Embedded forms) before launch, in case Mailchimp
// has since changed the field name for this list.

const MAILCHIMP_ACTION =
  "https://gmail.us1.list-manage.com/subscribe/post?u=8d30692928b98329a9f924b74&id=f3ce902615&f_id=004768e0f0";
const MAILCHIMP_HONEYPOT_NAME = "b_8d30692928b98329a9f924b74_f3ce902615";

export default function Newsletter() {
  return (
    <div className="flex flex-col items-start gap-10 rounded-[22px] bg-gradient-to-r from-coral to-kitchen p-9 text-white sm:flex-row sm:items-center sm:justify-between sm:p-14">
      <div>
        <h2 className="max-w-[420px] font-display text-[clamp(24px,3vw,32px)] font-bold">
          Better buying decisions, without the noise.
        </h2>
        <p className="mt-2.5 text-sm text-white/85">
          Practical product research, comparisons, and buying guides — delivered
          occasionally, never spammy.
        </p>
      </div>
      <form
        action={MAILCHIMP_ACTION}
        method="post"
        target="_blank"
        className="flex w-full min-w-0 gap-2.5 sm:min-w-[340px]"
      >
        <input
          type="email"
          name="EMAIL"
          placeholder="Email address"
          required
          className="flex-1 rounded-full px-[18px] py-3.5 text-sm text-ink"
        />
        {/* Honeypot field — Mailchimp bot protection, must remain empty */}
        <div aria-hidden="true" style={{ position: "absolute", left: "-5000px" }}>
          <input
            type="text"
            name={MAILCHIMP_HONEYPOT_NAME}
            tabIndex={-1}
            defaultValue=""
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
}
