import logo from "@/assets/krystal-logo.webp.asset.json";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex shrink-0">
      <img src={logo.url} alt="Krystal Ingredients" width={1600} height={956} className={`h-14 w-auto max-w-[150px] object-contain ${inverted ? "logo-monochrome" : ""}`} />
    </span>
  );
}
