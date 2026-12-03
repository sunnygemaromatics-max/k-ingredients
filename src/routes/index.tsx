import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Droplets, FlaskConical, Leaf, Snowflake, Atom, Factory } from "lucide-react";
import hero from "@/assets/botanicals-hero.jpg";
import facility from "@/assets/dahej-facility.jpg";
import { categories, products, type CategoryId } from "@/lib/products";
import { SectionHead } from "@/components/site/Layout";
import { useInquiry } from "@/components/site/Inquiry";
import { CountUp, Reveal } from "@/components/site/Motion";
import { Timeline } from "@/components/site/Timeline";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Krystal Ingredients — Built on Experience. Driven by Chemistry." },
      { name: "description", content: "Speciality aroma ingredients from Dahej, Gujarat: clove derivatives, cooling agents, citral and phenol derivatives, plus CMO/CDMO services." },
      { property: "og:title", content: "Krystal Ingredients — Built on Experience. Driven by Chemistry." },
      { property: "og:description", content: "A Gem Aromatics company manufacturing speciality aroma molecules in Dahej, Gujarat." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const icons: Record<CategoryId, typeof Leaf> = { clove: Leaf, cooling: Snowflake, citral: Droplets, phenol: Atom };

function Index() {
  const inquire = useInquiry();
  return (
    <>
      <section className="molecule-bg relative overflow-hidden border-b">
        <div className="container-site grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[55fr_45fr]">
          <div>
            <p className="eyebrow flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-lime" />A Gem Aromatics Group Company</p>
            <h1 className="mt-5 text-4xl font-bold leading-[1.15] md:text-[3.25rem]">Built on Experience.<br /><span className="text-forest">Driven by Chemistry.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Krystal Ingredients Private Limited is a wholly owned subsidiary of Gem Aromatics Limited, manufacturing speciality aroma molecules and essential-oil derivatives at its greenfield facility in Dahej, Gujarat.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="site"><Link to="/products">Explore Product Portfolio <ArrowRight className="h-4 w-4" /></Link></Button>
              <Button onClick={() => inquire()} variant="siteOutline">Custom Manufacturing Inquiry</Button>
            </div>
            <dl className="mt-12 grid max-w-xl grid-cols-3 gap-3 border-t pt-6 sm:gap-6">
              <div><dt className="font-display text-xl font-bold tabular-nums text-forest sm:text-2xl"><CountUp from={1950} to={1997} /></dt><dd className="mt-1 text-xs text-muted-foreground">Group Heritage</dd></div>
              <div><dt className="font-display text-xl font-bold tabular-nums text-forest sm:text-2xl"><CountUp from={0} to={30} suffix="+" /></dt><dd className="mt-1 text-xs text-muted-foreground">Speciality Molecules</dd></div>
              <div><dt className="font-display text-xl font-bold text-forest sm:text-2xl">Dahej, GJ</dt><dd className="mt-1 text-xs text-muted-foreground">Greenfield Facility</dd></div>
            </dl>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 -z-10 rounded-lg bg-[image:var(--gradient-brand)] opacity-10" />
            <img src={hero} alt="Clove buds, saffron, rose petals and menthol crystals beside a laboratory beaker" width={1600} height={1200} fetchPriority="high" className="aspect-[4/3] w-full rounded-lg border object-cover" />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-site">
          <SectionHead eyebrow="Core Chemistry" title="Four chemistry pillars, one manufacturing platform" lead="Browse our portfolio by product family — every listing includes CAS and FEMA identifiers and botanical source." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c, index) => {
              const Icon = icons[c.id];
              const count = products.filter((p) => p.category === c.id).length;
              return (
                <Reveal key={c.id} index={index} className="h-full">
                <Link to="/products" search={{ category: c.id }} className="card-site group flex h-full flex-col p-7 hover:-translate-y-1 hover:border-primary hover:shadow-lift">
                  <div className="flex items-center justify-between">
                    <span className={`grid h-11 w-11 place-items-center rounded-md ${c.id === "cooling" ? "bg-aqua/10 text-aqua" : "bg-secondary text-primary"}`}><Icon className="h-5 w-5" /></span>
                    <span className="rounded-sm bg-muted px-2 py-0.5 font-mono text-xs">{count} products</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold">{c.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{c.blurb}</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-forest">View products <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </Link>
                </Reveal>
              );
            })}
          </div>
          <div className="card-site mt-6 flex flex-col items-start justify-between gap-4 p-7 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <FlaskConical className="h-6 w-6 shrink-0 text-aqua" />
              <div><h3 className="font-semibold">Speciality Chemicals</h3><p className="text-sm text-muted-foreground">Complex speciality aroma molecules and customer-specific synthesis on request.</p></div>
            </div>
            <Button onClick={() => inquire({ product: "Speciality Chemicals / Custom Synthesis" })} variant="siteOutline" className="shrink-0">Discuss a molecule</Button>
          </div>
        </div>
      </section>

      <section className="border-y bg-secondary py-16 md:py-24">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[55fr_45fr]">
          <Reveal>
            <p className="eyebrow">Heritage & Scale</p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">The experience behind Krystal</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Gem Aromatics began its journey in 1997, founded by Vipul Parekh and Kaksha Parekh, with a focus on essential oils and aroma chemicals. Over the years, the group expanded its manufacturing capabilities, developed its derivatives portfolio and built relationships across domestic and international markets.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">Krystal builds on this foundation while developing capabilities for the group’s next stage of growth — connecting molecule development with the practical demands of industrial-scale manufacturing.</p>
            <div className="mt-8 flex flex-wrap gap-6">
              <a href="https://gemaromatics.com" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 font-semibold text-aqua">Discover Gem Aromatics <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></a>
              <Link to="/about" className="group inline-flex items-center gap-1 font-semibold text-forest">Our story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            </div>
          </Reveal>
          <img src={facility} alt="Stainless-steel reactors and distillation columns in a speciality chemicals plant" width={1600} height={1200} loading="lazy" className="aspect-[4/3] w-full rounded-lg border object-cover object-left" />
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-site">
          <SectionHead eyebrow="Milestones" title="From foundation to manufacturing" />
          <Timeline />
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container-site">
          <div className="molecule-bg relative overflow-hidden rounded-lg bg-forest p-10 text-forest-foreground md:p-14">
            <div className="absolute inset-x-0 top-0 h-[3px] bg-[image:var(--gradient-brand)]" />
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-lime">CMO / CDMO</p>
                <h2 className="mt-4 text-3xl font-bold md:text-4xl">Custom development & contract manufacturing</h2>
                <ul className="mt-6 grid gap-3 text-forest-foreground/85 sm:grid-cols-2">
                  {["Process development", "Catalyst evaluation", "Laboratory-to-commercial scale-up", "Custom synthesis"].map((t) => (
                    <li key={t} className="flex items-center gap-2"><Factory className="h-4 w-4 text-lime" />{t}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-3">
                <Button onClick={() => inquire({ product: "CMO / CDMO project" })} variant="site">Start a project</Button>
                <Link to="/capabilities" className="text-center text-sm font-semibold underline underline-offset-4">Our capabilities →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
