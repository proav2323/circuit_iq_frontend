import * as React from "react";
import { cn } from "@/lib/utils";

type Tone =
  | "default"
  | "primary"
  | "success"
  | "info"
  | "warning"
  | "destructive"
  | "outline";

const tones: Record<Tone, string> = {
  default: "bg-surface-high text-muted-foreground",
  primary: "bg-primary/15 text-primary border border-primary/30",
  success: "bg-success/15 text-success border border-success/30",
  info: "bg-info/15 text-info border border-info/30",
  warning: "bg-warning/15 text-warning border border-warning/30",
  destructive:
    "bg-destructive/25 text-destructive-foreground border border-destructive/50",
  outline: "border border-border/40 text-muted-foreground",
};

export function Badge({
  className,
  tone = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
