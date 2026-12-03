import { recoveredHtml } from "@/lib/wp-pages";

const IMPLANT_SUPPORT = [
  { href: "/servicii/implant-dentar/all-on-4-all-on-6/", label: "All-on-4 / All-on-6" },
  { href: "/servicii/augmentarea-osoasa/", label: "Augmentare osoasă" },
  { href: "/etapele-implantului-dentar/", label: "Etapele implantului dentar" },
  { href: "/cat-rezista-un-implant-dentar/", label: "Cât rezistă un implant dentar" },
  { href: "/recuperare-dupa-aditie-de-os-alimentatie-si-reactii-adverse/", label: "Recuperare după adiție de os" },
  { href: "/tipuri-de-implanturi-dentare/", label: "Tipuri de implanturi" },
  { href: "/ce-este-cat-costa-un-implant-dentar/", label: "Cât costă un implant dentar" },
];

const APARAT_SUPPORT = [
  { href: "/servicii/ortodontie/", label: "Ortodonție" },
  { href: "/servicii/aparat-dentar/spark/", label: "Alignere Spark" },
  { href: "/servicii/aparat-dentar/gutiera-de-contentie/", label: "Gutieră de contenție" },
  { href: "/cat-costa-un-aparat-dentar/", label: "Cât costă un aparat dentar" },
];

function supportLinks(path: string) {
  if (path === "/servicii/implant-dentar/") return IMPLANT_SUPPORT;
  if (path === "/servicii/aparat-dentar/") return APARAT_SUPPORT;
  if (path === "/servicii/ortodontie/") return APARAT_SUPPORT;
  return [];
}

export function RecoveredWpCopy({ path }: { path: string }) {
  const html = recoveredHtml(path);
  if (!html) return null;
  const links = supportLinks(path);

  return (
    <section className="ads-recovered-copy" aria-label="Informații complete din pagina live">
      <div className="mx-auto w-full max-w-[760px] px-4 py-16 md:px-0">
        {links.length ? (
          <nav aria-label="Pagini de sprijin" className="ads-recovered-links mb-10">
            <p>Continuă pe subiect</p>
            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        <div className="ads-blog-prose ads-blog-prose-light" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </section>
  );
}
