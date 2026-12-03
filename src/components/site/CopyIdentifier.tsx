import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CopyIdentifier({ value, kind }: { value: string; kind: "CAS" | "FEMA" }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 1500);
  };
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap font-mono font-medium text-aqua">
      {value}
      <span className="relative inline-flex">
        <Button variant="ghost" size="icon" className="h-8 w-8 text-aqua hover:text-aqua" onClick={copy} disabled={value === "—"} aria-label={`Copy ${kind} ${value}`} title={value === "—" ? `${kind} not available` : `Copy ${kind} number`}>
          {status === "copied" ? <Check /> : <Copy />}
        </Button>
        <span role="status" className="copy-feedback pointer-events-none absolute bottom-full right-0 mb-1 whitespace-nowrap rounded-sm bg-forest px-2 py-1 font-sans text-xs text-forest-foreground">
          {status === "copied" ? "Copied" : status === "error" ? "Unable to copy" : null}
        </span>
      </span>
    </span>
  );
}