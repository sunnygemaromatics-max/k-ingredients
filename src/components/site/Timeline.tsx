import { milestones } from "@/lib/products";
import { cn } from "@/lib/utils";
import { useReveal } from "./Motion";

export function Timeline({ vertical = false }: { vertical?: boolean }) {
  const { ref, ready, visible } = useReveal<HTMLOListElement>();
  return (
    <ol ref={ref} data-motion-ready={ready} data-visible={visible} className={cn("milestone-timeline", vertical ? "timeline-vertical" : "timeline-horizontal")}>
      {milestones.map((milestone, index) => (
        <li key={milestone.year} data-stagger={index} className="timeline-item">
          <span className="timeline-dot" aria-hidden="true" />
          <p className="font-mono text-sm font-medium text-primary">{milestone.year}</p>
          <h3 className="mt-2 font-semibold text-foreground">{milestone.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{milestone.text}</p>
        </li>
      ))}
    </ol>
  );
}