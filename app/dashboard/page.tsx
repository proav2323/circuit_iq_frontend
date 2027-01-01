"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import {
  ArrowRight,
  CircuitBoard,
  Clock,
  FileText,
  FlaskConical,
  ImageUp,
  Plus,
  ShieldAlert,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { projects } from "@/lib/mock-data";

const stats = [
  { label: "Projects", value: "4", icon: CircuitBoard, tone: "text-primary" },
  { label: "Experiments saved", value: "12", icon: FlaskConical, tone: "text-info" },
  { label: "Reports exported", value: "3", icon: FileText, tone: "text-success" },
  { label: "Errors found", value: "7", icon: ShieldAlert, tone: "text-warning" },
];

export default function DashboardPage() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function onPick(f: File | undefined) {
    if (!f) return;
    setFile(f.name);
    setBusy(true);
    window.setTimeout(() => router.push("/projects/rc-low-pass-01"), 900);
  }

  const statusTone = {
    Analyzed: "success",
    Processing: "info",
    Draft: "default",
  } as const;

  return (
    <AppShell
      title="Dashboard"
      subtitle="Welcome back, Asha. Your circuits are ready."
      actions={
        <Button size="sm" onClick={() => inputRef.current?.click()}>
          <Plus className="h-4 w-4" /> New project
        </Button>
      }
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((s) => (
            <Card key={s.label} className="bg-card">
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                  <p className="mt-1 text-2xl font-bold">{s.value}</p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-high">
                  <s.icon className={`h-5 w-5 ${s.tone}`} />
                </span>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Upload */}
        <Card className="relative overflow-hidden border-primary/25">
          <div className="pointer-events-none absolute inset-0 grid-canvas opacity-30" />
          <CardContent className="relative flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <UploadCloud className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-lg font-semibold">Analyze a new circuit</h2>
                <p className="mt-1 max-w-md text-sm text-muted-foreground">
                  Drop a circuit diagram or a photo of your breadboard. PNG, JPG
                  or PDF up to 10 MB.
                </p>
                {file && (
                  <p className="mt-2 flex items-center gap-2 text-xs text-primary">
                    <ImageUp className="h-3.5 w-3.5" />
                    {busy ? `Analyzing ${file}…` : file}
                  </p>
                )}
              </div>
            </div>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
              <input
                ref={inputRef}
                type="file"
                accept="image/*,.pdf"
                className="hidden"
                onChange={(e) => onPick(e.target.files?.[0])}
              />
              <Button onClick={() => inputRef.current?.click()} disabled={busy}>
                {busy ? "Analyzing…" : "Upload image"} <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                disabled={busy}
                onClick={() => onPick(new File(["demo"], "rc_filter_photo.jpg"))}
              >
                Try a sample
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Projects */}
        <section id="projects">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2 className="text-lg font-semibold tracking-tight">Your projects</h2>
              <p className="text-sm text-muted-foreground">
                Open a project to view its analysis, simulation and report.
              </p>
            </div>
            <Badge tone="outline">{projects.length} projects</Badge>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((p) => (
              <Link key={p.id} href={`/projects/${p.id}`} className="group block">
                <Card className="h-full transition-colors group-hover:border-primary/45">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-high text-muted-foreground transition-colors group-hover:bg-primary/15 group-hover:text-primary">
                          <CircuitBoard className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="font-semibold group-hover:text-primary">
                            {p.name}
                          </h3>
                          <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                            {p.imageName}
                          </p>
                        </div>
                      </div>
                      <Badge tone={statusTone[p.status]}>{p.status}</Badge>
                    </div>
                    <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
                      {p.description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {p.tags.map((t) => (
                        <Badge key={t}>{t}</Badge>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-border/20 pt-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <CircuitBoard className="h-3.5 w-3.5" /> {p.components} parts
                      </span>
                      {p.confidence > 0 && (
                        <span className="flex items-center gap-1.5">
                          <Sparkles className="h-3.5 w-3.5 text-primary" />
                          {p.confidence}% confidence
                        </span>
                      )}
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" /> {p.updatedAt}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
