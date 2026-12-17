import { Truck } from "lucide-react";
import { site } from "@/lib/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 font-bold tracking-tight">
      <span className="grid size-9 place-items-center rounded-lg bg-accent-400 text-brand-900">
        <Truck aria-hidden className="size-5" />
      </span>
      <span className={light ? "text-white" : "text-brand-900"}>{site.name}</span>
    </span>
  );
}
