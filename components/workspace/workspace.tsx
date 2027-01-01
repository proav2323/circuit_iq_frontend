"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  CircuitBoard,
  Copy,
  Download,
  FileText,
  Info,
  MessageSquareText,
  Printer,
  ScanLine,
  Save,
  ShieldAlert,
  Waves,
  Waypoints,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAnalysis, projects } from "@/lib/mock-data";
import { Oscilloscope } from "@/components/workspace/oscilloscope";
import { SchematicCanvas } from "@/components/workspace/schematic-canvas";
import { AiChat } from "@/components/workspace/ai-chat";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "schematic", label: "Schematic", icon: ScanLine },
  { id: "components", label: "Components", icon: CircuitBoard },
  { id: "connections", label: "Connections", icon: Waypoints },
  { id: "ai", label: "AI Questions", icon: MessageSquareText },
  { id: "calculations", label: "Calculations", icon: Calculator },
  { id: "simulation", label: "Simulation", icon: Waves },
  { id: "errors", label: "Errors", icon: ShieldAlert },
  { id: "report", label: "Report", icon: FileText },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function Workspace({ id }: { id: string }) {
  const [tab, setTab] = useState<TabId>("schematic");
  const analysis = getAnalysis(id);
  const project = projects.find((p) => p.id === id);
  const title = project?.name ?? analysis.title;
  const errorCount = analysis.errors.filter((e) => e.severity === "error").length;
  const warnCount = analysis.errors.filter((e) => e.severity === "warning").length;

  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  function copyNetlist() {
    navigator.clipboard?.writeText(analysis.spice).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      {/* Project banner */}
      <Card className="relative overflow-hidden border-primary/25">
        <div className="pointer-events-none absolute inset-0 grid-canvas opacity-25" />
        <CardContent className="relative flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <CircuitBoard className="h-6 w-6" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold tracking-tight">{title}</h2>
                <Badge tone="success">Analyzed · {project?.confidence ?? 96}%</Badge>
              </div>
              <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                {analysis.summary.split(". ")[0]}.
              </p>
              <p className="mt-1.5 font-mono text-[11px] text-muted-foreground">
                {project?.imageName ?? "circuit.jpg"} · {analysis.components.length} components ·{" "}
                {analysis.connections.length} nets
              </p>
            </div>
          </div>
          <div className="flex shrink-0 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSaved(true);
                window.setTimeout(() => setSaved(false), 1800);
              }}
            >
              {saved ? <CheckCircle2 className="h-4 w-4" /> : <Save className="h-4 w-4" />}
              {saved ? "Experiment saved" : "Save experiment"}
            </Button>
            <Button size="sm" onClick={() => setTab("report")}>
              <FileText className="h-4 w-4" /> Report
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto rounded-xl border border-border/20 bg-card p-1.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors",
              tab === t.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-surface-high hover:text-foreground",
            )}
          >
            <t.icon className="h-4 w-4" />
            {t.label}
            {t.id === "errors" && warnCount > 0 && (
              <span className="rounded-full bg-warning/20 px-1.5 text-[10px] text-warning">
                {warnCount + errorCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Panels */}
      {tab === "schematic" && (
        <div className="grid gap-5 lg:grid-cols-[1fr_18rem]">
          <Card>
            <CardHeader>
              <CardTitle>Reconstructed schematic</CardTitle>
              <p className="text-sm text-muted-foreground">
                Wires, nodes and component values are traced from the uploaded
                image. Confidence is shown for each part.
              </p>
            </CardHeader>
            <CardContent>
              <SchematicCanvas />
            </CardContent>
          </Card>
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Identified configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Badge tone="info">{analysis.configuration}</Badge>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {analysis.summary}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Key results</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5 text-sm">
                {analysis.calculations.slice(0, 3).map((c) => (
                  <div key={c.name} className="flex items-center justify-between gap-3">
                    <span className="text-muted-foreground">{c.name}</span>
                    <span className="font-mono font-semibold text-primary">
                      {c.result} {c.unit}
                    </span>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setTab("calculations")}
                  className="pt-1 text-xs font-medium text-primary hover:underline"
                >
                  See all calculations →
                </button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {tab === "components" && (
        <Card>
          <CardHeader>
            <CardTitle>Detected components</CardTitle>
            <p className="text-sm text-muted-foreground">
              {analysis.components.length} components found. Values and labels
              are read from the image text.
            </p>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-border/20 text-left text-xs text-muted-foreground">
                  <th className="pb-2 font-medium">Designator</th>
                  <th className="pb-2 font-medium">Type</th>
                  <th className="pb-2 font-medium">Value / Label</th>
                  <th className="pb-2 font-medium">Pins</th>
                  <th className="pb-2 font-medium">Placement</th>
                  <th className="pb-2 text-right font-medium">Confidence</th>
                </tr>
              </thead>
              <tbody>
                {analysis.components.map((c) => (
                  <tr key={c.id} className="border-b border-border/10 last:border-0">
                    <td className="py-3 font-mono font-semibold text-primary">{c.designator}</td>
                    <td className="py-3 capitalize text-muted-foreground">{c.kind}</td>
                    <td className="py-3">{c.value}</td>
                    <td className="py-3 font-mono text-xs text-muted-foreground">{c.pins.join(", ")}</td>
                    <td className="py-3 text-muted-foreground">{c.placement}</td>
                    <td className="py-3 text-right">
                      <span
                        className={cn(
                          "font-mono text-xs font-semibold",
                          c.confidence >= 95
                            ? "text-success"
                            : c.confidence >= 90
                              ? "text-primary"
                              : "text-warning",
                        )}
                      >
                        {c.confidence}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {tab === "connections" && (
        <div className="grid gap-5 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Reconstructed connections</CardTitle>
              <p className="text-sm text-muted-foreground">
                Each wire becomes a net. Two pins on the same net are connected.
              </p>
            </CardHeader>
            <CardContent className="space-y-2">
              {analysis.connections.map((c, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-lg border border-border/15 bg-surface-low px-3.5 py-2.5 text-sm"
                >
                  <span className="font-mono font-semibold">{c.from}</span>
                  <span className="h-px flex-1 bg-wire/50" />
                  <span className="font-mono font-semibold">{c.to}</span>
                  <Badge tone="primary" className="ml-2">{c.net}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Net list</CardTitle>
              <p className="text-sm text-muted-foreground">
                Grouped by net name. This is the input to the SPICE netlist.
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              {Object.entries(
                analysis.connections.reduce<Record<string, string[]>>((acc, c) => {
                  const pins = [c.from.replace("+", ""), c.to.replace("+", "")];
                  acc[c.net] = [...(acc[c.net] ?? []), ...pins];
                  return acc;
                }, {}),
              ).map(([net, pins]) => (
                <div key={net} className="rounded-lg border border-border/15 bg-surface-low p-3.5">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-primary">{net}</span>
                    <Badge>{pins.length} pins</Badge>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {pins.map((p, i) => (
                      <span
                        key={`${p}-${i}`}
                        className="rounded border border-border/20 bg-card px-2 py-0.5 font-mono text-xs"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {tab === "ai" && (
        <div className="grid gap-5 lg:grid-cols-[1fr_16rem]">
          <AiChat opening={analysis.summary} />
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Circuit facts for the AI</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs text-muted-foreground">
                <p>
                  <span className="text-foreground">Topology:</span> {analysis.configuration}
                </p>
                <p>
                  <span className="text-foreground">Parts:</span>{" "}
                  {analysis.components.map((c) => `${c.designator} ${c.value}`).join(" · ")}
                </p>
                <p>
                  <span className="text-foreground">Nets:</span>{" "}
                  {[...new Set(analysis.connections.map((c) => c.net))].join(", ")}
                </p>
                <p>
                  <span className="text-foreground">Simulation:</span> input {analysis.input.amp} Vpp at{" "}
                  {analysis.input.freq / 1000} kHz
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Try asking</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5 text-xs text-muted-foreground">
                <p>“Why is the output smaller?”</p>
                <p>“What does R1 do?”</p>
                <p>“What happens at 5 kHz?”</p>
                <p>“Find possible errors.”</p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {tab === "calculations" && (
        <div>
          <div className="mb-4">
            <h2 className="text-lg font-semibold tracking-tight">Electrical calculations</h2>
            <p className="text-sm text-muted-foreground">
              Each value uses the detected component values. The formula is shown
              so you can check the result by hand.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {analysis.calculations.map((c) => (
              <Card key={c.name}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">{c.name}</p>
                      <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                        {c.formula}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-high text-primary">
                      <Calculator className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-4 text-3xl font-bold text-primary">
                    {c.result}
                    <span className="ml-1.5 text-base font-medium text-muted-foreground">
                      {c.unit}
                    </span>
                  </p>
                  <p className="mt-1.5 text-sm text-muted-foreground">{c.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {tab === "simulation" && (
        <div className="space-y-5">
          <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
            <Card>
              <CardHeader>
                <CardTitle>Waveform viewer</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Move the frequency slider to see how the filter reacts.
                </p>
              </CardHeader>
              <CardContent>
                <Oscilloscope
                  input={analysis.input}
                  output={analysis.output}
                  note={analysis.waveformNote}
                />
              </CardContent>
            </Card>
            <Card className="flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>SPICE netlist</CardTitle>
                  <Button variant="outline" size="sm" onClick={copyNetlist}>
                    <Copy className="h-3.5 w-3.5" /> {copied ? "Copied" : "Copy"}
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Generated from the reconstructed connections.
                </p>
              </CardHeader>
              <CardContent className="flex-1">
                <pre className="h-full overflow-x-auto rounded-lg border border-border/20 bg-surface-lowest p-4 font-mono text-xs leading-relaxed text-muted-foreground">
                  {analysis.spice.split("\n").map((line, i) => (
                    <div key={i} className={line.startsWith("*") ? "text-muted-foreground/60" : "text-foreground"}>
                      {line || " "}
                    </div>
                  ))}
                </pre>
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold">Run this netlist in ngspice</p>
                <p className="text-xs text-muted-foreground">
                  Save the file as rc_filter.cir, then run: ngspice rc_filter.cir
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => download(analysis.spice, `${id}.cir`)}
              >
                <Download className="h-4 w-4" /> Download .cir
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {tab === "errors" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold tracking-tight">Electrical rule check</h2>
              <p className="text-sm text-muted-foreground">
                CircuitIQ checked polarity, ratings, current limits and loading.
              </p>
            </div>
            <div className="flex gap-2">
              <Badge tone="destructive">{errorCount} errors</Badge>
              <Badge tone="warning">{warnCount} warnings</Badge>
              <Badge tone="info">
                {analysis.errors.filter((e) => e.severity === "info").length} notes
              </Badge>
            </div>
          </div>
          <div className="space-y-3">
            {analysis.errors.map((e, i) => {
              const Icon =
                e.severity === "error"
                  ? XCircle
                  : e.severity === "warning"
                    ? AlertTriangle
                    : Info;
              const tone =
                e.severity === "error"
                  ? "text-destructive-foreground bg-destructive/25 border-destructive/50"
                  : e.severity === "warning"
                    ? "text-warning bg-warning/10 border-warning/30"
                    : "text-info bg-info/10 border-info/30";
              return (
                <div
                  key={i}
                  className={cn("flex gap-4 rounded-xl border p-4", tone)}
                >
                  <Icon className="mt-0.5 h-5 w-5 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-foreground">{e.title}</h3>
                      <Badge tone="outline" className="font-mono">{e.rule}</Badge>
                      <Badge>{e.component}</Badge>
                    </div>
                    <p className="mt-1.5 text-sm text-muted-foreground">{e.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === "report" && (
        <div className="space-y-5">
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle>Experiment report</CardTitle>
                <p className="mt-1 text-sm text-muted-foreground">
                  Ready to export for your lab file or assignment.
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => window.print()}>
                  <Printer className="h-4 w-4" /> Print / PDF
                </Button>
                <Button
                  size="sm"
                  onClick={() => download(reportText(title, analysis), `${id}-report.txt`)}
                >
                  <Download className="h-4 w-4" /> Download
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <ReportSection title="1. Circuit identification">
                <p>{analysis.configuration}</p>
                <p className="mt-2">{analysis.summary}</p>
              </ReportSection>
              <ReportSection title="2. Detected components">
                <ul className="space-y-1">
                  {analysis.components.map((c) => (
                    <li key={c.id}>
                      <span className="font-mono text-foreground">{c.designator}</span> —{" "}
                      {c.value} ({c.kind}, {c.confidence}% confidence)
                    </li>
                  ))}
                </ul>
              </ReportSection>
              <ReportSection title="3. Connections">
                <ul className="space-y-1">
                  {analysis.connections.map((c, i) => (
                    <li key={i}>
                      <span className="font-mono text-foreground">
                        {c.from} → {c.to}
                      </span>{" "}
                      (net {c.net})
                    </li>
                  ))}
                </ul>
              </ReportSection>
              <ReportSection title="4. Calculations">
                <div className="grid gap-2 sm:grid-cols-2">
                  {analysis.calculations.map((c) => (
                    <div key={c.name} className="rounded-lg bg-surface-low px-3 py-2">
                      <p className="text-xs text-muted-foreground">{c.name}</p>
                      <p className="font-mono text-sm text-primary">
                        {c.result} {c.unit}
                      </p>
                    </div>
                  ))}
                </div>
              </ReportSection>
              <ReportSection title="5. Simulation">
                <p>
                  Input: {analysis.input.amp} Vpp sine at {analysis.input.freq / 1000} kHz.
                  Output: {analysis.output.gain} Vpp, phase {analysis.output.phase}°.
                </p>
              </ReportSection>
              <ReportSection title="6. Electrical rule check">
                <ul className="space-y-1.5">
                  {analysis.errors.map((e, i) => (
                    <li key={i}>
                      <span className="font-semibold text-foreground uppercase">{e.severity}</span>{" "}
                      — {e.title} ({e.rule})
                    </li>
                  ))}
                </ul>
              </ReportSection>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

function ReportSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-border/20 pt-4 first:border-0 first:pt-0">
      <h3 className="mb-2 text-sm font-semibold text-primary">{title}</h3>
      <div className="text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

function download(text: string, name: string) {
  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

function reportText(title: string, a: ReturnType<typeof getAnalysis>) {
  return [
    `CircuitIQ Report — ${title}`,
    "=".repeat(40),
    "",
    "1. Identification",
    a.configuration,
    a.summary,
    "",
    "2. Components",
    ...a.components.map((c) => `${c.designator}: ${c.value} (${c.kind}, ${c.confidence}%)`),
    "",
    "3. Connections",
    ...a.connections.map((c) => `${c.from} -> ${c.to} [${c.net}]`),
    "",
    "4. Calculations",
    ...a.calculations.map((c) => `${c.name}: ${c.formula} = ${c.result} ${c.unit}`),
    "",
    "5. Simulation",
    `Input ${a.input.amp} Vpp at ${a.input.freq} Hz; output gain ${a.output.gain}, phase ${a.output.phase} deg`,
    "",
    "6. Errors",
    ...a.errors.map((e) => `[${e.severity.toUpperCase()}] ${e.title} (${e.rule}, ${e.component})`),
  ].join("\n");
}
