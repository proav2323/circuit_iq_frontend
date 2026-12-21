"use client";
import { LucideIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

export default function Btn({
  name,
  Icon,
  onClick,
}: {
  name: string;
  Icon?: LucideIcon;
  onClick: () => void;
}) {
  const router = useRouter();

  return (
    <div
      onClick={onClick}
      className={`flex font-bold flex-row items-center justify-start cursor-pointer hover:bg-[var(--secondary)] transition-all ease-in-out duration-500 p-2 rounded-md bg-[var(--primary)]`}
    >
      {Icon ? (
        <Icon className="text-sm text-muted-foreground" size={20} />
      ) : null}
      <span className="ml-1 text-md">{name}</span>
    </div>
  );
}
