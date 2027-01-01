import { featureList } from "@/lib/mock-data";
import * as Icons from "lucide-react";
import Link from "next/link";
import { ArrowRight, Sparkles, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Logo } from "@/components/logo";
import { HeroSchematic } from "@/components/landing/hero-schematic";

const steps = [
  { n: "01", t: "Upload", d: "Add a photo, scan or diagram of your circuit." },
  { n: "02", t: "Analyze", d: "AI finds parts, labels, values and wires." },
  { n: "03", t: "Understand", d: "Read the calculations, waveforms and AI explanation." },
  { n: "04", t: "Report", d: "Save the experiment and export a report." },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-border/20 bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
          <Logo />
          <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#workflow" className="hover:text-foreground">Workflow</a>
            <a href="#simulate" className="hover:text-foreground">Simulation</a>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/login">
              <Button variant="ghost" size="sm">Log in</Button>
            </Link>
            <Link href="/login">
              <Button size="sm">Get started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 grid-canvas opacity-40" />
          <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
            <div>
              <Badge tone="primary" className="mb-5">
                <Sparkles className="h-3 w-3" /> AI-powered electronics intelligence
              </Badge>
              <h1 className="text-balance text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Understand any circuit from a{" "}
                <span className="text-primary">photo</span>.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                CircuitIQ detects components, rebuilds the connections, runs the
                numbers and simulates the behaviour. Then it explains everything
                in words that an engineering student can follow.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/login">
                  <Button size="lg">
                    Start a free project <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button size="lg" variant="outline">
                    View live demo
                  </Button>
                </Link>
              </div>
              <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-border/20 pt-6">
                {[
                  ["13", "core features"],
                  ["< 5 s", "to analyze a diagram"],
                  ["SPICE", "netlist ready"],
                ].map(([v, l]) => (
                  <div key={l}>
                    <dt className="text-2xl font-bold text-primary">{v}</dt>
                    <dd className="text-xs text-muted-foreground">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <HeroSchematic />
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-t border-border/20 bg-surface-low/50">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 lg:py-20">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-primary uppercase">
                What CircuitIQ does
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                From image to full circuit understanding
              </h2>
              <p className="mt-3 text-muted-foreground">
                Every circuit you upload goes through the same pipeline: detect,
                reconstruct, identify, calculate, simulate and explain.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featureList.map((f) => {
                const Icon =
                  (Icons as unknown as Record<string, Icons.LucideIcon>)[f.icon] ??
                  Icons.Zap;
                return (
                  <div
                    key={f.title}
                    className="group rounded-xl border border-border/20 bg-card p-5 transition-colors hover:border-primary/40"
                  >
                    <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-semibold">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {f.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Workflow */}
        <section id="workflow" className="border-t border-border/20">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 lg:py-20">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-widest text-primary uppercase">
                  How it works
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                  Four steps, then it is done
                </h2>
              </div>
              <p className="max-w-sm text-sm text-muted-foreground">
                You can check and correct every step. CircuitIQ keeps the
                confidence score of each detection visible.
              </p>
            </div>
            <ol className="mt-10 grid gap-4 md:grid-cols-4">
              {steps.map((s) => (
                <li
                  key={s.n}
                  className="relative rounded-xl border border-border/20 bg-card p-5"
                >
                  <span className="font-mono text-xs font-semibold text-primary">
                    {s.n}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold">{s.t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Simulation highlight */}
        <section id="simulate" className="border-t border-border/20">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:py-20">
            <div>
              <Badge tone="info" className="mb-4">
                <Zap className="h-3 w-3" /> SPICE + oscilloscope
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                See the circuit react before you build it.
              </h2>
              <p className="mt-4 text-muted-foreground">
                CircuitIQ writes a SPICE netlist from the connections it found and
                plots the input and output waveforms side by side. For the RC
                low-pass filter, the output is 0.846 Vpp and lags the input by
                32.1° at 1 kHz.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {[
                  "Cutoff frequency, gain and phase with each formula shown",
                  "Electrical rule checks for polarity, ratings and overloads",
                  "AI answers about any component or node in the circuit",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="text-muted-foreground">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border/25 bg-canvas p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground">
                  rc_low_pass — transient
                </span>
                <div className="flex gap-3">
                  <span className="flex items-center gap-1.5 text-[11px] text-info">
                    <span className="h-2 w-2 rounded-full bg-info" /> VIN
                  </span>
                  <span className="flex items-center gap-1.5 text-[11px] text-success">
                    <span className="h-2 w-2 rounded-full bg-success" /> VOUT
                  </span>
                </div>
              </div>
              <StaticScope />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border/20">
          <div className="mx-auto w-full max-w-6xl px-5 py-16">
            <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card p-8 text-center sm:p-12">
              <div className="pointer-events-none absolute inset-0 ai-gradient opacity-10" />
              <h2 className="relative text-3xl font-bold tracking-tight">
                Your next lab starts with one upload.
              </h2>
              <p className="relative mx-auto mt-3 max-w-lg text-muted-foreground">
                Create an account, add a circuit photo, and get the analysis in
                seconds.
              </p>
              <div className="relative mt-7 flex flex-wrap justify-center gap-3">
                <Link href="/login">
                  <Button size="lg">
                    Create account <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="lg" variant="outline">Log in</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/20">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-muted-foreground sm:flex-row">
          <Logo />
          <p>AI-powered electronics intelligence for engineering students.</p>
        </div>
      </footer>
    </div>
  );
}

function StaticScope() {
  const w = 520;
  const h = 220;
  const mid = h / 2;
  const amp = 56;
  const cycles = 2.5;
  const mk = (gain: number, phase: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 200; i++) {
      const t = i / 200;
      const x = 20 + t * (w - 40);
      const y = mid - amp * gain * Math.sin(2 * Math.PI * cycles * t + phase);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full">
      {[0.25, 0.5, 0.75].map((f) => (
        <line
          key={f}
          x1="20"
          x2={w - 20}
          y1={h * f}
          y2={h * f}
          stroke="var(--canvas-grid)"
          strokeDasharray="3 5"
        />
      ))}
      <line x1="20" x2={w - 20} y1={mid} y2={mid} stroke="var(--canvas-grid)" />
      <polyline
        points={mk(1, 0)}
        fill="none"
        stroke="var(--waveform-ch1)"
        strokeWidth="2"
      />
      <polyline
        points={mk(0.846, (-32.1 * Math.PI) / 180)}
        fill="none"
        stroke="var(--waveform-ch2)"
        strokeWidth="2"
      />
    </svg>
  );
}
