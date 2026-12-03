import { createFileRoute } from "@tanstack/react-router";
import { Beaker, Factory, Gauge, Handshake, Layers, TrendingUp } from "lucide-react";
import facility from "@/assets/dahej-facility.jpg";
import { PageHero, SectionHead } from "@/components/site/Layout";
import { useInquiry } from "@/components/site/Inquiry";
import { Reveal } from "@/components/site/Motion";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/capabilities")({
  head: () => ({
    meta: [
      { title: "R&D, Manufacturing & CMO/CDMO — Krystal Ingredients" },
      { name: "description", content: "Multipurpose speciality-chemistry manufacturing in Dahej, Gujarat: yield and selectivity optimisation, catalyst evaluation, scale-up and contract manufacturing." },
      { property: "og:title", content: "R&D, Manufacturing & CMO/CDMO — Krystal Ingredients" },
      { property: "og:description", content: "Multipurpose speciality-chemistry manufacturing in Dahej, Gujarat: yield and selectivity optimisation, catalyst evaluation, scale-up and contract manufacturing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Capabilities,
});

const pillars = [
  { icon: Layers, title: "Multipurpose Dahej platform", text: "A multipurpose manufacturing platform designed to support a range of chemical processes across cooling agents, clove derivatives, citral chemistry and phenol derivatives." },
  { icon: TrendingUp, title: "Yield & selectivity optimisation", text: "Supported by the group’s in-house R&D, development work focuses on improving yields and selectivity in every process." },
  { icon: Gauge, title: "Catalyst evaluation", text: "Evaluating catalyst performance to establish efficient, consistent and scalable manufacturing routes." },
  { icon: Beaker, title: "Lab-to-commercial scale-up", text: "Connecting laboratory development with commercial production to translate promising chemistry into practical ingredient solutions." },
  { icon: Factory, title: "Customer-specific manufacturing", text: "From process development and scale-up to customer-specific manufacturing, with practical pathways to commercial production." },
  { icon: Handshake, title: "Long-term partnerships", text: "Combining chemical know-how, manufacturing flexibility and a shared commitment to product quality with the wider group’s expertise." },
];

function Capabilities() {
  const inquire = useInquiry();
  return (
    <>
      <PageHero eyebrow="R&D & Manufacturing" title="Chemistry with a Manufacturing Focus" lead="Krystal’s Dahej facility supports the group’s expansion across cooling agents, clove derivatives and additional areas of speciality chemistry, including citral chemistry and phenol derivatives." />
      <section className="py-16 md:py-24">
        <div className="container-site">
          <SectionHead eyebrow="Capabilities" title="From molecule to commercial scale" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p, index) => (
              <Reveal key={p.title} index={index}>
              <article className="card-site h-full p-8 hover:-translate-y-1 hover:border-primary hover:shadow-lift">
                <p.icon className="h-6 w-6 text-aqua" />
                <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y bg-secondary py-16 md:py-24">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[45fr_55fr]">
          <img src={facility} alt="Reactors and distillation columns in a speciality chemicals plant" width={1600} height={1200} loading="lazy" className="aspect-[4/3] w-full rounded-lg border object-cover object-left" />
          <Reveal>
            <p className="eyebrow">CMO / CDMO</p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">Custom Development & Contract Manufacturing</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>Krystal’s capabilities provide a foundation for collaboration with customers seeking speciality ingredient development and manufacturing support.</p>
              <p>From process development and scale-up to customer-specific manufacturing opportunities, the focus is on understanding technical requirements and developing practical pathways to commercial production.</p>
              <p>Working in conjunction with the wider group’s expertise, Krystal aims to build partnerships that combine chemical know-how, manufacturing flexibility and a shared commitment to product quality.</p>
            </div>
            <Button onClick={() => inquire({ product: "CMO / CDMO project" })} variant="site" className="mt-8">Discuss your project</Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
