"use client";
const email = process.env.NEXT_PUBLIC_ENQUIRY_EMAIL;
const open = !!email && !email.endsWith("@example.com");
const field = "mt-2 w-full rounded-lg border border-navy/40 bg-white p-3";

export default function Form() {
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!open) return;
    const d = new FormData(e.currentTarget);
    const body = ["name", "country", "care", "reply"].map((k) => `${k}: ${d.get(k)}`).join("\n");
    window.location.href = `mailto:${email}?subject=Medical%20travel%20enquiry&body=${encodeURIComponent(body)}`;
  }
  return (
    <form onSubmit={send} className="mt-8 grid gap-5">
      <label className="font-semibold">Your name<input name="name" required autoComplete="name" className={field} /></label>
      <label className="font-semibold">Country you live in<input name="country" required autoComplete="country-name" className={field} /></label>
      <label className="font-semibold">Type of care
        <select name="care" className={field}>
          {["Not sure yet", "Heart", "Orthopaedic", "Eye", "Dental", "Fertility", "Cancer", "Other"].map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <label className="font-semibold">Email or phone for our reply<input name="reply" required className={field} /></label>
      <label className="flex items-start gap-3">
        <input type="checkbox" required className="mt-1.5" />
        I agree that MEDIVANTA CARE may use these details to reply to my enquiry.
      </label>
      <button disabled={!open} className="rounded-full bg-gold px-7 py-4 font-bold disabled:cursor-not-allowed disabled:bg-mist">
        {open ? "Open email to send" : "Enquiries are not open yet"}
      </button>
      {open && <p className="text-sm">This opens your email app. Nothing is sent until you press send there.</p>}
    </form>
  );
}
