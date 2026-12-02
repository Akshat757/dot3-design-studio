import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { packages, services } from "@/data/studio";

export const metadata: Metadata = {
  title: "Packages",
  description: "Basic, Standard and Premium packages from DOT THREE Design Studio, compared side by side.",
};

export default function PackagesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
      <p className="eyebrow">Packages</p>
      <h1 className="display mt-4 max-w-3xl text-5xl sm:text-6xl">Choose how far we take your project</h1>
      <p className="text-ink-soft mt-6 max-w-2xl text-lg">
        Every package is tailored to your site and brief. Fees are shared after a short consultation.
      </p>

      <div className="mt-16 grid gap-6 lg:grid-cols-3">
        {packages.map((pkg, i) => {
          const featured = "featured" in pkg && pkg.featured;
          return (
            <Reveal
              key={pkg.id}
              delay={i * 0.1}
              className={`flex flex-col border p-8 sm:p-10 ${
                featured ? "bg-ink text-paper border-ink" : "border-greige bg-paper"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="display text-4xl">{pkg.name}</h2>
                {featured && (
                  <span className="bg-accent text-paper rounded-full px-3 py-1 text-[10px] tracking-[0.2em] uppercase">
                    Most chosen
                  </span>
                )}
              </div>
              <p className={`mt-3 ${featured ? "text-greige" : "text-ink-soft"}`}>{pkg.tagline}</p>

              <p className={`eyebrow mt-8 ${featured ? "text-greige" : ""}`}>Services</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {services.map((s) => {
                  const included = pkg.services.includes(s.id);
                  return (
                    <li
                      key={s.id}
                      className={`rounded-full border px-3 py-1 text-xs ${
                        included
                          ? featured
                            ? "border-paper"
                            : "border-ink"
                          : "border-current opacity-30 line-through"
                      }`}
                    >
                      <span className="sr-only">{included ? "Included: " : "Not included: "}</span>
                      {s.title}
                    </li>
                  );
                })}
              </ul>

              <p className={`eyebrow mt-8 ${featured ? "text-greige" : ""}`}>Deliverables</p>
              <ul className="mt-3 flex-1 space-y-3 text-sm">
                {pkg.deliverables.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span className="bg-accent mt-1.5 size-1.5 shrink-0 rounded-full" aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>

              <Link
                href="/consultation/"
                className={`mt-10 rounded-full px-6 py-3 text-center text-sm transition-colors ${
                  featured ? "bg-paper text-ink hover:bg-greige" : "bg-ink text-paper hover:bg-accent"
                }`}
              >
                Enquire about {pkg.name}
              </Link>
            </Reveal>
          );
        })}
      </div>

      <p className="text-ink-soft mt-10 text-sm">
        Need something in between?{" "}
        <Link href="/questionnaire/" className="text-ink underline underline-offset-4">
          Tell us about your project
        </Link>{" "}
        and we’ll shape a package around it.
      </p>
    </div>
  );
}
