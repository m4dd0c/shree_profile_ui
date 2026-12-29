import type { FormEvent } from "react";
import { branches, email, instagram, services, whatsapp } from "../data";
import { buttonClass } from "./ui/button";

const field = "mt-1.5 w-full rounded-sm border border-line bg-white px-3.5 py-3 text-base";

function send(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const d = new FormData(e.currentTarget);
  const text = [
    `Hello, I am ${d.get("name")} from ${d.get("city")}.`,
    `I need: ${d.get("service")}.`,
    d.get("details"),
  ].filter(Boolean).join("\n");
  window.open(whatsapp(text), "_blank", "noopener");
}

export function Contact() {
  return (
    <section id="contact" className="border-t border-line py-20 sm:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="h-section">Start your project</h2>
          <p className="mt-4 max-w-md text-muted">Tell us what you have in mind. The form opens WhatsApp with your message ready to send.</p>
          <form onSubmit={send} className="mt-8 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium">
              Your name
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="text-sm font-medium">
              City
              <input name="city" required autoComplete="address-level2" className={field} />
            </label>
            <label className="text-sm font-medium sm:col-span-2">
              What do you need?
              <select name="service" className={field}>
                {services.map((s) => <option key={s.name}>{s.name}</option>)}
                <option>Something else</option>
              </select>
            </label>
            <label className="text-sm font-medium sm:col-span-2">
              Sizes or details (optional)
              <textarea name="details" rows={4} className={field} />
            </label>
            <button type="submit" className={buttonClass("primary", "sm:col-span-2")}>Continue on WhatsApp</button>
          </form>
        </div>

        <div>
          {branches.map((b) => (
            <div key={b.city} className="border-t border-ink/20 py-7">
              <h3 className="text-2xl font-semibold">{b.city}</h3>
              <address className="mt-2 text-muted not-italic">{b.address}</address>
              <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                <a href={`tel:${b.phone.tel}`} className="font-semibold hover:text-brand">{b.phone.display}</a>
                <a href={b.map} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-brand">Open in Maps</a>
              </p>
            </div>
          ))}
          <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-ink/20 py-6">
            <a href={`mailto:${email}`} className="break-all underline underline-offset-4 hover:text-brand">{email}</a>
            <a href={instagram} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-brand">@shree_profile</a>
          </div>
          <iframe
            title="Map to the Ahmedabad branch"
            loading="lazy"
            className="h-72 w-full rounded-sm border-0 grayscale"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3670.1904768567856!2d72.53982479999999!3d23.0901221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e8365c08ca4af%3A0x2e033892ebbc335f!2sShree%20profile%20and%20glass!5e0!3m2!1sen!2sin!4v1791436791711!5m2!1sen!2sin"
          />
        </div>
      </div>
    </section>
  );
}
