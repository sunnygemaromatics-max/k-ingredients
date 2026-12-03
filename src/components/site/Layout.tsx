import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { useInquiry } from "./Inquiry";
import { categories } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Motion";

const nav = [
  { to: "/about", label: "About Us" },
  { to: "/products", label: "Products" },
  { to: "/capabilities", label: "R&D & Manufacturing" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const inquire = useInquiry();
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/90 backdrop-blur-md">
      <div className="container-site flex h-20 items-center justify-between gap-4">
        <Link to="/" aria-label="Krystal Ingredients home"><Logo /></Link>
        <nav aria-label="Main navigation" className="hidden h-full items-center gap-6 xl:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="nav-link relative flex h-full items-center whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors hover:text-primary" activeProps={{ className: "text-primary font-semibold" }}>{n.label}</Link>
          ))}
          <a href="https://gemaromatics.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-muted-foreground hover:text-primary">Gem Aromatics Group <ArrowUpRight className="h-3.5 w-3.5" /></a>
        </nav>
        <div className="flex items-center gap-2">
          <Button onClick={() => inquire()} variant="site" className="hidden sm:inline-flex">Request Quote / Sample</Button>
          <Button variant="ghost" size="icon" className="xl:hidden" aria-label={open ? "Close menu" : "Menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
        </div>
      </div>
      {open && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t bg-card xl:hidden">
          <div className="container-site flex flex-col py-3">
            {nav.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="nav-link relative w-fit py-2.5 font-medium" activeProps={{ className: "text-primary" }}>{n.label}</Link>)}
            <a href="https://gemaromatics.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 py-2.5 text-sm text-muted-foreground">Gem Aromatics Group <ArrowUpRight className="h-3.5 w-3.5" /></a>
            <Button onClick={() => { setOpen(false); inquire(); }} variant="site" className="mt-2">Request Quote / Sample</Button>
          </div>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-forest text-forest-foreground">
      <div className="container-site grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo inverted />
          <p className="mt-4 text-sm leading-relaxed text-forest-foreground/80">Krystal Ingredients Private Limited is a wholly owned subsidiary of Gem Aromatics Limited.</p>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest">Facility</h4>
          <p className="mt-4 text-sm leading-relaxed text-forest-foreground/80">Greenfield speciality-manufacturing facility<br />Dahej, Gujarat, India</p>
          <p className="mt-3 flex items-center gap-2 text-sm"><span className="h-2 w-2 rounded-full bg-lime" />Commercial Production Active</p>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest">Products</h4>
          <ul className="mt-4 space-y-2 text-sm text-forest-foreground/80">
            {categories.map((c) => <li key={c.id}><Link to="/products" search={{ category: c.id }} className="hover:text-forest-foreground">{c.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest">B2B Inquiries</h4>
          <p className="mt-4 text-sm leading-relaxed text-forest-foreground/80">Samples, COA, custom synthesis and commercial quotes.</p>
          <Link to="/contact" className="mt-3 inline-block text-sm font-semibold underline underline-offset-4">Contact our team →</Link>
          <p className="mt-4 text-xs leading-relaxed text-forest-foreground/80">Certifications &amp; Regulatory Documentation Available on Request</p>
        </div>
      </div>
      <div className="border-t border-forest-foreground/15">
        <div className="container-site py-5 text-xs text-forest-foreground/60">Krystal Ingredients — Advancing Speciality Chemistry Through Expertise and Manufacturing.</div>
      </div>
    </footer>
  );
}

export function SectionHead({ eyebrow, title, lead, center = false }: { eyebrow: string; title: string; lead?: string; center?: boolean }) {
  return (
    <Reveal className={`mb-12 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">{title}</h2>
      {lead && <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{lead}</p>}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <section className="molecule-bg border-b bg-secondary">
      <div className="container-site py-20 md:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.15] md:text-5xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{lead}</p>
      </div>
    </section>
  );
}
