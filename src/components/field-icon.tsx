import type { ServiceSlug } from "@/data/site-content";

type FieldIconName = ServiceSlug | "arbeitsbuehne" | "motorsaege" | "standort" | "galerie" | "neuigkeiten" | "teilen" | "link" | "instagram" | "facebook" | "brief";

export function FieldIcon({ name, size = 32, className }: { name: FieldIconName; size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 32 32" width={size} height={size} className={className}
      fill="none" stroke="currentColor" strokeWidth={1.55} strokeLinecap="round" strokeLinejoin="round">
      <use href={`/icons/enbergs.svg#${name}`} />
    </svg>
  );
}
