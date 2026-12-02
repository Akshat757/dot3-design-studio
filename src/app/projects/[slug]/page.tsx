import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteImage } from "@/components/site-image";
import { getProject, projectImageSrc, projects } from "@/data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    openGraph: { images: [projectImageSrc(project.slug, 0)] },
  };
}

const kindLabel = { render: "Design", site: "On site", plan: "Plan" } as const;

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const { specs, estimated } = project;
  const rows: { key: keyof typeof specs | "location"; label: string; value?: string }[] = [
    { key: "type", label: "Project type", value: specs.type },
    { key: "builtUp", label: "Built-up area", value: specs.builtUp },
    { key: "configuration", label: "Configuration", value: specs.configuration },
    { key: "plot", label: "Plot size", value: specs.plot },
    // TODO(client): confirm locations; projects without one fall back to the studio's home city as an estimate.
    { key: "location", label: "Location", value: project.location ?? "Indore, Madhya Pradesh" },
    { key: "scope", label: "Scope of work", value: specs.scope },
  ];
  const isEstimate = (key: string) =>
    key === "location" ? !project.location : (estimated as string[]).includes(key);
  const hasEstimates = rows.some((r) => r.value && isEstimate(r.key));

  return (
    <article>
      <SiteImage
        src={projectImageSrc(project.slug, 0)}
        alt={project.images[0].alt}
        priority
        className="h-[70svh] w-full object-cover"
      />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {project.concept && <p className="eyebrow">{project.concept}</p>}
          <h1 className="display mt-3 text-5xl sm:text-6xl">{project.name}</h1>
          <p className="text-ink-soft mt-8 text-lg leading-8">{project.description}</p>
        </div>
        <section aria-labelledby="specs-heading" className="bg-stone self-start p-6 sm:p-8">
          <h2 id="specs-heading" className="eyebrow">
            Project details
          </h2>
          <dl className="divide-greige mt-4 divide-y">
            {rows
              .filter((r) => r.value)
              .map((r) => (
                <div key={r.key} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3.5 text-sm">
                  <dt className="text-ink-soft">{r.label}</dt>
                  <dd>
                    {r.value}
                    {isEstimate(r.key) && (
                      <span className="text-ink-soft ml-1.5 text-[11px] tracking-wide" title="Estimated">
                        est.
                      </span>
                    )}
                  </dd>
                </div>
              ))}
          </dl>
          {hasEstimates && (
            <p className="text-ink-soft mt-4 text-xs">Figures marked est. are approximate.</p>
          )}
        </section>
      </div>

      {project.images.length > 1 && (
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-8 md:grid-cols-2">
          {project.images.slice(1).map((img, i) => (
            <figure key={img.source}>
              <SiteImage
                src={projectImageSrc(project.slug, i + 1)}
                alt={img.alt}
                className="bg-mist w-full object-cover"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <figcaption className="eyebrow mt-3">{kindLabel[img.kind]}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <div className="border-greige mx-auto mt-20 flex max-w-7xl flex-wrap items-center justify-between gap-6 border-t px-4 pt-10 sm:px-8">
        <Link href="/consultation/" className="bg-ink text-paper hover:bg-accent rounded-full px-6 py-3 text-sm">
          Book a consultation
        </Link>
        <Link href={`/projects/${next.slug}/`} className="text-right">
          <span className="eyebrow block">Next project</span>
          <span className="display hover:text-accent text-3xl">{next.name}</span>
        </Link>
      </div>
    </article>
  );
}
