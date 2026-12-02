import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { services } from "@/data/studio";

export const metadata: Metadata = {
  title: "Services",
  description: "Construction, Design & Supervision and BIM: the three core services of DOT THREE Design Studio.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
      <p className="eyebrow">Services</p>
      <h1 className="display mt-4 max-w-3xl text-5xl sm:text-6xl">Everything your project needs, under one roof</h1>
      <p className="text-ink-soft mt-6 max-w-2xl text-lg">
        Three core services that take a project from an idea on paper to a finished building. Choose one, or let
        us handle all three.
      </p>

      <ol className="mt-20 space-y-20 sm:space-y-28">
        {services.map((s, i) => (
          <Reveal as="li" key={s.id} className="border-greige grid gap-8 border-t pt-10 lg:grid-cols-12">
            <p className="display text-greige text-6xl lg:col-span-2">{String(i + 1).padStart(2, "0")}</p>
            <div className="lg:col-span-5">
              <h2 className="display text-4xl sm:text-5xl">{s.title}</h2>
              <p className="text-accent mt-3">{s.summary}</p>
              <p className="text-ink-soft mt-5 leading-7">{s.body}</p>
            </div>
            <ul className="space-y-3 lg:col-span-4 lg:col-start-9">
              {s.includes.map((item) => (
                <li key={item} className="flex gap-3 text-sm">
                  <span className="bg-accent mt-1.5 size-1.5 shrink-0 rounded-full" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>

      <div className="bg-stone mt-28 flex flex-wrap items-center justify-between gap-6 p-8 sm:p-12">
        <div>
          <h2 className="display text-3xl sm:text-4xl">Not sure what you need?</h2>
          <p className="text-ink-soft mt-2">Compare our packages, or talk it through with the studio.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/packages/" className="bg-ink text-paper hover:bg-accent rounded-full px-7 py-4 text-sm">
            View packages
          </Link>
          <Link
            href="/consultation/"
            className="border-ink hover:bg-ink hover:text-paper rounded-full border px-7 py-4 text-sm"
          >
            Book a consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
