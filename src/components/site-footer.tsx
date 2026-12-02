import Link from "next/link";
import { nav, site } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-greige/50 mt-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:grid-cols-2 sm:px-8">
        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact/" className="hover:text-accent">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">Keep in touch</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-accent">
                {site.email}
              </a>
            </li>
            {site.phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-accent">
                  {phone}
                </a>
              </li>
            ))}
            <li>
              <a href={site.address.mapUrl} target="_blank" rel="noreferrer" className="hover:text-accent">
                <address className="text-ink-soft not-italic">{site.address.lines.join(", ")}</address>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-greige text-ink-soft border-t px-4 py-6 text-center text-xs">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
