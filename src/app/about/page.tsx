import type { Metadata } from "next";
import Link from "next/link";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { SiteImage } from "@/components/site-image";
import { about, philosophy, pillars, vision } from "@/data/studio";

export const metadata: Metadata = {
  title: "Studio",
  description: "About DOT THREE Design Studio: our vision, philosophy and approach.",
};

export default function AboutPage() {
  const beliefs = [
    { title: vision.title, body: vision.body },
    { title: vision.secondaryTitle, body: vision.secondaryBody },
    { title: philosophy.title, body: philosophy.body },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
      <section className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">The studio</p>
          <h1 className="display mt-4 text-5xl sm:text-6xl">Manifesting dreams</h1>
          <p className="text-ink-soft mt-8 text-lg leading-8">{about}</p>
        </div>
        <ImageReveal className="overflow-hidden">
          <SiteImage
            src="/images/studio/vision.webp"
            alt="Contemporary house with a sloping roof"
            className="aspect-[4/3] w-full object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </ImageReveal>
      </section>

      <section className="mt-28">
        <p className="eyebrow">What we believe</p>
        <div className="mt-8 grid gap-10 md:grid-cols-3">
          {beliefs.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.1} className="border-greige border-t pt-6">
              <h2 className="display text-accent text-3xl">{b.title}</h2>
              <p className="text-ink-soft mt-3">{b.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-28">
        <p className="eyebrow">Our approach</p>
        <ol className="mt-8 grid gap-10 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.1}>
              <p className="display text-greige text-5xl">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="display mt-3 text-3xl">{p.title}</h3>
              <p className="text-ink-soft mt-2">{p.body}</p>
            </Reveal>
          ))}
        </ol>
        <Link
          href="/consultation/"
          className="bg-ink text-paper hover:bg-accent mt-16 inline-block rounded-full px-7 py-4 text-sm"
        >
          Book a consultation
        </Link>
      </section>
    </div>
  );
}
