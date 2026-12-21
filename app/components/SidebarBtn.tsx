"use client";
import { LucideIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

export default function SidebarBtn({
  name,
  Icon,
  activeRoute,
  onClick,
}: {
  name: string;
  Icon?: LucideIcon;
  activeRoute: string;
  onClick: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const isActive = pathname === activeRoute;

  return (
    <div
      onClick={onClick}
      className={`flex flex-row items-center justify-start cursor-pointer hover:bg-[var(--background)] transition-all ease-in-out duration-500 p-2 rounded-md transition-all duration-200 ${isActive ? "bg-[var(--secondary)]" : Icon ? "bg-transparent" : "bg-[var(--card)]"}`}
    >
      {Icon ? (
        <Icon className="text-sm text-muted-foreground" size={20} />
      ) : null}
      <span className={`text-md ${Icon ? "ml-2" : "ml-0"}`}>{name}</span>
    </div>
  );
}
