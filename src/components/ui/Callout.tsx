import type { HTMLAttributes } from "react";
import { AlertTriangle, Info, CheckCircle2, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export type CalloutVariant = "info" | "success" | "warning" | "danger";

const variantStyles: Record<CalloutVariant, { classes: string; Icon: typeof Info }> = {
  info: { classes: "bg-brand-soft text-fg border-brand", Icon: Info },
  success: { classes: "bg-success-soft text-fg border-success", Icon: CheckCircle2 },
  warning: { classes: "bg-warning-soft text-fg border-warning", Icon: AlertTriangle },
  danger: { classes: "bg-danger-soft text-fg border-danger", Icon: ShieldAlert },
};

interface CalloutProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CalloutVariant;
  title?: string;
}

export function Callout({ className, variant = "info", title, children, ...props }: CalloutProps) {
  const { classes, Icon } = variantStyles[variant];
  return (
    <div
      role={variant === "danger" || variant === "warning" ? "alert" : "note"}
      className={cn(
        "flex gap-3 rounded-[var(--radius-md)] border-l-4 p-4 text-sm",
        classes,
        className,
      )}
      {...props}
    >
      <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
      <div className="flex flex-col gap-1">
        {title ? <p className="font-semibold">{title}</p> : null}
        <div>{children}</div>
      </div>
    </div>
  );
}
