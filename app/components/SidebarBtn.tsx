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
  Icon: LucideIcon;
  activeRoute: string;
  onClick: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const isActive = pathname === activeRoute;

  return (
    <div
      onClick={onClick}
      className={`w-[98%] flex flex-row items-center justify-start cursor-pointer hover:bg-[var(--background)] transition-all ease-in-out duration-500 p-2 rounded-md transition-all duration-200 ${isActive ? "bg-[var(--secondary)]" : "bg-transparent"}`}
    >
      <Icon className="text-sm text-muted-foreground" size={20} />
      <span className="ml-2 text-md">{name}</span>
    </div>
  );
}
