import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/Layout";
import { Timeline } from "@/components/site/Timeline";
import { Reveal } from "@/components/site/Motion";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Krystal Ingredients — A Gem Aromatics Company" },
      { name: "description", content: "Established in 2021, Krystal Ingredients is the Gem Aromatics Group's expansion into speciality aroma molecules, manufacturing in Dahej, Gujarat." },
      { property: "og:title", content: "About Krystal Ingredients — A Gem Aromatics Company" },
      { property: "og:description", content: "Established in 2021, Krystal Ingredients is the Gem Aromatics Group's expansion into speciality aroma molecules, manufacturing in Dahej, Gujarat." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function Block({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-6 border-t py-14 lg:grid-cols-[1fr_2fr] lg:gap-16">
      <Reveal><p className="eyebrow">{eyebrow}</p><h2 className="mt-3 text-2xl font-bold md:text-3xl">{title}</h2></Reveal>
      <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

function About() {
  return (
    <>
      <PageHero eyebrow="About Krystal Ingredients" title="Built on Experience. Driven by Chemistry." lead="Krystal Ingredients Private Limited is a wholly owned subsidiary of Gem Aromatics Limited, established to expand the group’s presence in speciality ingredients and value-added chemical manufacturing." />
      <section className="container-site py-10">
        <Block eyebrow="Who we are" title="A Gem Aromatics Group company">
          <p>Operating from its greenfield manufacturing facility in Dahej, Gujarat, Krystal Ingredients builds on Gem Aromatics’ experience in essential oils and aroma chemicals since 1997. As a speciality-ingredients manufacturer, Krystal combines chemical expertise, process development and commercial manufacturing capabilities, complemented by custom development and contract manufacturing (CMO/CDMO) services to address evolving customer requirements.</p>
          <p>As a Gem Aromatics Group company, Krystal brings together chemical expertise, process development and manufacturing capabilities to create ingredients for evolving industry requirements — focused on complex speciality aroma molecules and synthetic products in addition to essential oils.</p>
        </Block>
        <Block eyebrow="2021 onwards" title="A New Chapter in Speciality Ingredients">
          <p>Established in 2021, Krystal Ingredients represents the Gem Aromatics Group’s strategic expansion into higher-value speciality molecules and new areas of chemistry.</p>
          <p>Its portfolio includes cooling agents and clove derivatives, with further development focused on citral chemistry and phenol derivatives.</p>
          <p>At Krystal, the focus extends beyond producing ingredients. It is about translating chemical knowledge into commercially viable products through process development, manufacturing discipline and quality-focused operations.</p>
          <p className="border-l-[3px] border-primary pl-5 font-medium text-foreground">Our purpose is to develop speciality ingredient capabilities that address customer requirements, open new opportunities in chemical manufacturing and support the next phase of the group’s growth.</p>
        </Block>
        <Block eyebrow="Since 1997" title="The Experience Behind Krystal">
          <p>Gem Aromatics began its journey in 1997, founded by Vipul Parekh and Kaksha Parekh, with a focus on essential oils and aroma chemicals. Over the years, the group expanded its manufacturing capabilities, developed its derivatives portfolio and built relationships across domestic and international markets.</p>
          <p>Krystal builds on this foundation while developing capabilities for the group’s next stage of growth. Supported by the group’s research and development expertise and commercial experience, Krystal connects molecule development with the practical demands of industrial-scale manufacturing.</p>
          <p>This combination of established experience and a dedicated speciality-manufacturing platform enables Krystal to pursue new product opportunities while maintaining a focus on process efficiency, consistency and customer requirements.</p>
          <a href="https://gemaromatics.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-base font-semibold text-aqua">Discover Gem Aromatics <ArrowRight className="h-4 w-4" /></a>
        </Block>
        <Block eyebrow="Timeline" title="From Foundation to Manufacturing">
          <Timeline vertical />
        </Block>
        <Block eyebrow="The future" title="Looking Ahead">
          <p>Krystal Ingredients is building on an established legacy while developing new capabilities for the future of speciality chemistry.</p>
          <p>With a growing portfolio, a dedicated manufacturing platform and the experience of Gem Aromatics behind it, Krystal is focused on expanding its capabilities, developing new ingredient opportunities and building enduring customer partnerships.</p>
        </Block>
      </section>
    </>
  );
}
