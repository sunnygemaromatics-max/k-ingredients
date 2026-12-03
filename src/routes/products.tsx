import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { Search, FlaskConical } from "lucide-react";
import { categories, filterProducts, products, resolveCategory, sourceMarkup } from "@/lib/products";
import { coaInquirySearch } from "@/lib/inquiry";
import { PageHero } from "@/components/site/Layout";
import { RichText } from "@/components/site/RichText";
import { useInquiry } from "@/components/site/Inquiry";
import { CopyIdentifier } from "@/components/site/CopyIdentifier";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): { category?: string | undefined; cat?: string | undefined; q?: string | undefined } => {
    const out: { category?: string | undefined; cat?: string | undefined; q?: string | undefined } = {};
    if (typeof search["category"] === "string") out.category = search["category"];
    if (typeof search["cat"] === "string") out.cat = search["cat"];
    if (typeof search["q"] === "string") out.q = search["q"];
    return out;
  },
  head: () => ({
    meta: [
      { title: "Product Catalog — Krystal Ingredients" },
      { name: "description", content: "Searchable catalog of clove derivatives, cooling agents, citral and phenol derivatives with CAS and FEMA numbers." },
      { property: "og:title", content: "Product Catalog — Krystal Ingredients" },
      { property: "og:description", content: "Search 30 speciality aroma ingredients by name, CAS or FEMA number." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Products,
});

const headings = ["#", "Product Name", "CAS No.", "FEMA No.", "Botanical Source", ""];

function TableColumns() {
  return <colgroup><col className="w-[4%]" /><col className="w-[25%]" /><col className="w-[15%]" /><col className="w-[10%]" /><col className="w-[27%]" /><col className="w-[19%]" /></colgroup>;
}

function Products() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const inquire = useInquiry();
  const cat = resolveCategory(search.category ?? search.cat);
  const q = search.q ?? "";
  const rows = filterProducts(products, cat, q);
  const tabs = [{ id: "all", name: "All Products" }, ...categories];
  const filterRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const filter = filterRef.current;
    if (!filter) return;
    const update = () => {
      const active = filter.querySelector<HTMLElement>('[aria-selected="true"]');
      if (!active) return;
      filter.style.setProperty("--pill-x", `${active.offsetLeft}px`);
      filter.style.setProperty("--pill-width", `${active.offsetWidth}px`);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(filter);
    document.fonts.ready.then(update);
    return () => observer.disconnect();
  }, [cat]);

  return (
    <>
      <PageHero eyebrow="Product Directory" title="Speciality aroma ingredients catalog" lead="Clove oils, cooling agents, citral and phenol derivatives for speciality aroma applications." />
      <section className="py-12 md:py-16">
        <div className="container-site">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-5">
            <p className="text-sm font-medium text-muted-foreground">Product portfolio <span className="ml-2 rounded-sm bg-secondary px-2 py-1 font-mono text-xs text-forest">{rows.length} / {products.length}</span></p>
            <label className="relative block w-full sm:w-80">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <span className="sr-only">Search products</span>
              <input value={q} onChange={(e) => navigate({ search: (p) => ({ ...p, q: e.target.value || undefined }), replace: true })}
                placeholder="Search name, CAS or FEMA…" className="h-11 w-full rounded-md border bg-card pl-9 pr-3 text-sm outline-hidden focus:border-aqua focus:ring-2 focus:ring-aqua/20" />
            </label>
          </div>
          <div className="scroll-hide overflow-x-auto py-5">
            <div ref={filterRef} className="category-filter" role="tablist" aria-label="Product categories">
              {tabs.map((tab) => (
                <Button key={tab.id} asChild variant="ghost" className={`h-10 shrink-0 px-3 text-xs transition-colors sm:text-sm ${cat === tab.id ? "text-primary-foreground hover:bg-transparent hover:text-primary-foreground" : "text-muted-foreground hover:bg-secondary"}`}>
                  <Link from={Route.fullPath} to="." role="tab" aria-selected={cat === tab.id} aria-controls="product-results" id={`category-${tab.id}`}
                    search={(previous) => ({ ...previous, cat: undefined, category: tab.id === "all" ? undefined : tab.id })} replace resetScroll={false}>
                    {tab.name}
                  </Link>
                </Button>
              ))}
            </div>
          </div>

          <div className="relative rounded-md border bg-card" id="product-results" role="tabpanel" aria-labelledby={`category-${cat}`}>
            <div ref={headerRef} className="scroll-hide sticky top-20 z-30 overflow-x-auto rounded-t-md bg-forest text-forest-foreground" onScroll={(event) => { if (tableRef.current) tableRef.current.scrollLeft = event.currentTarget.scrollLeft; }}>
              <table className="catalog-table text-left" aria-hidden="true">
                <TableColumns />
                <thead><tr>{headings.map((heading, index) => <th key={index}>{heading}</th>)}</tr></thead>
              </table>
            </div>
            <div ref={tableRef} className="overflow-x-auto rounded-b-md" onScroll={(event) => { if (headerRef.current) headerRef.current.scrollLeft = event.currentTarget.scrollLeft; }}>
              <table className="catalog-table text-left text-sm" aria-label="Krystal Ingredients product catalog">
                <TableColumns />
                <thead className="sr-only"><tr>{headings.map((heading, index) => <th key={index} scope="col">{heading || "Inquiry"}</th>)}</tr></thead>
                <tbody>
                  {rows.map((product, index) => (
                    <tr key={product.name} className="border-t transition-colors hover:bg-secondary">
                      <td className="px-5 py-4 font-mono text-xs text-muted-foreground">{index + 1}</td>
                      <td className="px-5 py-4 font-semibold">
                        {product.name}
                        {cat === "all" && <span className={`mt-1 block w-fit rounded-sm px-1.5 py-0.5 text-[0.65rem] font-semibold uppercase ${product.category === "cooling" ? "bg-aqua/10 text-aqua" : "bg-secondary text-forest"}`}>{categories.find((category) => category.id === product.category)?.short}</span>}
                      </td>
                      <td className="px-5 py-4"><CopyIdentifier value={product.cas} kind="CAS" /></td>
                      <td className="px-5 py-4"><CopyIdentifier value={product.fema} kind="FEMA" /></td>
                      <td className="px-5 py-4 text-muted-foreground"><RichText text={sourceMarkup(product)} /></td>
                      <td className="px-5 py-4 text-right">
                        <Button asChild variant="outline" size="sm" className="border-forest text-forest hover:bg-secondary hover:text-forest">
                          <Link to="/contact" search={coaInquirySearch(product)}>Inquire / Request COA</Link>
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {rows.length === 0 && <tr><td colSpan={6} className="px-5 py-12 text-center text-muted-foreground">No products match “{q}”.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
            <p>Showing {rows.length} of {products.length} products</p>
            <p>Certifications &amp; Regulatory Documentation Available on Request</p>
          </div>

          <div className="mt-12 grid gap-6 border-t py-8 md:grid-cols-[auto_1fr_auto] md:items-center">
            <FlaskConical className="h-8 w-8 text-aqua" />
            <div>
              <h2 className="text-xl font-semibold">Speciality Chemicals</h2>
              <p className="mt-1 text-muted-foreground">Beyond the listed portfolio, Krystal focuses on complex speciality aroma molecules and synthetic products. Share your target molecule and specification for a custom synthesis assessment.</p>
            </div>
            <Button onClick={() => inquire({ product: "Custom synthesis" })} variant="site">Custom synthesis inquiry</Button>
          </div>
        </div>
      </section>
    </>
  );
}
