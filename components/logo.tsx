import { CircuitBoard } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  withText = true,
}: {
  className?: string;
  withText?: boolean;
}) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2", className)}>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <CircuitBoard className="h-5 w-5" />
      </span>
      {withText && (
        <span className="text-lg font-bold tracking-tight">
          Circuit<span className="text-primary">IQ</span>
        </span>
      )}
    </Link>
  );
}
