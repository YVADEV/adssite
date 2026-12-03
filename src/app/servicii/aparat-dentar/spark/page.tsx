import { RecoveredWpCopy } from "@/components/seo/RecoveredWpCopy";
import type { Metadata } from "next";
import PrototypeFrame from "@/components/prototype/PrototypeFrame";
import SparkServicePageClient from "@/components/services/SparkServicePageClient";
import { JsonLd, breadcrumbLd, faqLd, serviceLd } from "@/components/seo/JsonLd";
import { publicPageMetadata, SITE_URL } from "@/lib/seo";

const PATH = "/servicii/aparat-dentar/spark/";
const NAME = "Alignere transparente";
const DESCRIPTION =
  "Alignere transparente în Cluj: Spark și Angel Aligner. Gutiere discrete, tratament personalizat și evaluare ortodontică la Alverna Dental Studio.";

const faqItems = [
  {
    q: "Este aparatul dentar Spark vizibil?",
    a: "Gutierele Spark sunt transparente și au un aspect discret, fiind greu de observat în interacțiunile de zi cu zi.",
  },
  {
    q: "Pot mânca purtând gutierele?",
    a: "Gutierele se îndepărtează în timpul mesei și se reaplică după igienizarea dinților.",
  },
  {
    q: "Cât durează tratamentul?",
    a: "Durata depinde de complexitatea cazului și este stabilită după consultația inițială.",
  },
  {
    q: "Este potrivit pentru adulți?",
    a: "Da, Spark este o opțiune potrivită pentru adulți și adolescenți, în funcție de recomandarea medicului.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return publicPageMetadata({
  title: "Alignere transparente Cluj | Spark și Angel Aligner | Alverna Dental Studio",
  description: DESCRIPTION,
  path: PATH,
});
}

export default function SparkPage() {
  const url = `${SITE_URL}${PATH}`;
  return (
    <PrototypeFrame>
      <JsonLd
        data={breadcrumbLd([
          { name: "Acasă", url: `${SITE_URL}/` },
          { name: "Servicii", url: `${SITE_URL}/servicii/` },
          { name: NAME, url },
        ])}
      />
      <JsonLd data={serviceLd({ name: NAME, description: DESCRIPTION, url })} />
      <JsonLd data={faqLd(faqItems)} />
      <SparkServicePageClient />
      <RecoveredWpCopy path="/servicii/aparat-dentar/spark/" />
    </PrototypeFrame>
  );
}
