import { AppShell } from "@/components/app-shell";
import { Workspace } from "@/components/workspace/workspace";
import { projects } from "@/lib/mock-data";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  const title = project?.name ?? "Circuit Analysis";

  return (
    <AppShell
      title={title}
      subtitle={`Project workspace · ${project?.imageName ?? "analysis"}`}
      actions={
        <Link
          href="/dashboard"
          className="hidden items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground hover:bg-surface-high hover:text-foreground sm:inline-flex"
        >
          <ChevronLeft className="h-4 w-4" /> Dashboard
        </Link>
      }
    >
      <Workspace id={id} />
    </AppShell>
  );
}
