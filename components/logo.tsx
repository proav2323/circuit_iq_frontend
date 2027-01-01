import { CircuitBoard } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import Image from "next/image";
import LogoImage from "../public/logo.jpg";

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
        <Image width={20} height={20} src={LogoImage} alt="logo image" />
      </span>
      {withText && (
        <span className="text-lg font-bold tracking-tight">
          Circuit<span className="text-primary">IQ</span>
        </span>
      )}
    </Link>
  );
}
