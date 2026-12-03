import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, MapPin, Building2 } from "lucide-react";
import { PageHero } from "@/components/site/Layout";
import { InquiryForm } from "@/components/site/InquiryForm";
import { formatInquiryProduct, resolveInquiryType, validateInquirySearch } from "@/lib/inquiry";

export const Route = createFileRoute("/contact")({
  validateSearch: validateInquirySearch,
  head: () => ({
    meta: [
      { title: "Contact & Sample Requests — Krystal Ingredients" },
      { name: "description", content: "Request samples, COA, custom synthesis or commercial quotes from Krystal Ingredients, Dahej, Gujarat." },
      { property: "og:title", content: "Contact & Sample Requests — Krystal Ingredients" },
      { property: "og:description", content: "Request samples, COA, custom synthesis or commercial quotes from Krystal Ingredients, Dahej, Gujarat." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const search = Route.useSearch();
  return <ContactContent key={JSON.stringify(search)} product={formatInquiryProduct(search.product, search.cas)} type={resolveInquiryType(search.type)} />;
}

function ContactContent({ product, type }: { product: string; type: ReturnType<typeof resolveInquiryType> }) {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero eyebrow="Contact" title="Request a sample, COA or quote" lead="Tell us about your application and volumes. Our commercial and technical team will respond to every B2B inquiry." />
      <section className="py-16 md:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[2fr_1fr]">
          <div className="card-site p-5 sm:p-8">
            {sent ? (
              <div className="flex flex-col items-center gap-3 py-16 text-center">
                <CheckCircle2 className="h-12 w-12 text-primary" />
                <h2 className="text-xl font-semibold">Thank you — your inquiry has been noted.</h2>
                <p className="text-muted-foreground">Our team will be in touch shortly.</p>
              </div>
            ) : <InquiryForm defaultProduct={product} defaultType={type} onSubmitted={() => setSent(true)} />}
          </div>
          <aside className="space-y-6">
            <div className="card-site p-7">
              <MapPin className="h-5 w-5 text-primary" />
              <h3 className="mt-4 font-semibold">Manufacturing facility</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Krystal Ingredients Private Limited<br />Greenfield Speciality-Manufacturing Facility, Dahej GIDC, Bharuch, Gujarat, India</p>
            </div>
            <div className="card-site p-7">
              <Building2 className="h-5 w-5 text-primary" />
              <h3 className="mt-4 font-semibold">Corporate Office</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">A Wholly Owned Subsidiary of Gem Aromatics Limited<br />Mumbai, Maharashtra, India</p>
              <a href="mailto:info@krystalingredients.com" className="mt-2 inline-block break-all text-sm font-medium text-aqua hover:underline">info@krystalingredients.com</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
