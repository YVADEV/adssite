import type { Metadata } from "next";

import PrototypeFrame from "@/components/prototype/PrototypeFrame";
import { RecoveredWpCopy } from "@/components/seo/RecoveredWpCopy";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { CLINIC } from "@/lib/contact";
import { publicPageMetadata, SITE_URL } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return publicPageMetadata({
    title: "Oferte speciale",
    description: "Oferte și opțiuni de plată la Alverna Dental Studio Cluj, preluate din pagina live WordPress.",
    path: "/oferte-speciale/",
  });
}

export default function OferteSpecialePage() {
  return (
    <PrototypeFrame>
      <JsonLd
        data={breadcrumbLd([
          { name: "Acasă", url: `${SITE_URL}/` },
          { name: "Oferte speciale", url: `${SITE_URL}/oferte-speciale/` },
        ])}
      />
      <main className="ads-light-surface pb-16 pt-10">
        <header className="mx-auto w-full max-w-[760px] px-4">
          <h1 className="text-[40px] font-extrabold tracking-[-0.04em] md:text-[52px]">Oferte speciale</h1>
          <p className="mt-4 text-[17px] leading-[1.6]">
            Programare: <a href={`tel:${CLINIC.phoneTel}`}>{CLINIC.phoneDisplay}</a> ·{" "}
            <a href={CLINIC.formPageHref}>formular de consultație</a>
          </p>
        </header>
        <RecoveredWpCopy path="/oferte-speciale/" />
      </main>
    </PrototypeFrame>
  );
}
