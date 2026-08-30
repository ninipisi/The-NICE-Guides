import type { ReactNode } from "react";
import { FactPlaceholder } from "./FactPlaceholder";

export function FactRow({ label, value }: { label: string; value: ReactNode | null }) {
  return (
    <div className="border-border flex flex-col gap-0.5 border-b py-2 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between">
      <dt className="text-fg-muted text-sm font-medium">{label}</dt>
      <dd className="text-fg text-sm">{value ?? <FactPlaceholder />}</dd>
    </div>
  );
}
