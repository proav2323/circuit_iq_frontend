"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";

export function Oscilloscope({
  input,
  output,
  note,
}: {
  input: { label: string; freq: number; amp: number; phase: number };
  output: { label: string; gain: number; phase: number };
  note: string;
}) {
  const [freq, setFreq] = useState(input.freq);
  const [showInput, setShowInput] = useState(true);
  const [showOutput, setShowOutput] = useState(true);

  // Recompute the output gain from the filter transfer function for the chosen frequency.
  const fc = 1591.5;
  const gain = useMemo(() => 1 / Math.sqrt(1 + (freq / fc) ** 2), [freq]);
  const phase = useMemo(() => (-Math.atan(freq / fc) * 180) / Math.PI, [freq]);

  const w = 720;
  const h = 280;
  const mid = h / 2;
  const amp = 72;
  const cycles = 2.5;

  function points(g: number, ph: number) {
    const out: string[] = [];
    for (let i = 0; i <= 240; i++) {
      const t = i / 240;
      const x = 40 + t * (w - 80);
      const y = mid - amp * g * Math.sin(2 * Math.PI * cycles * t + (ph * Math.PI) / 180);
      out.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return out.join(" ");
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-border/20 bg-canvas p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-muted-foreground">
            transient · 2.5 ms window
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowInput((v) => !v)}
              className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
                showInput
                  ? "border-info/50 bg-info/15 text-info"
                  : "border-border/30 text-muted-foreground"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-waveform-ch1" />
              {input.label} (CH1)
            </button>
            <button
              type="button"
              onClick={() => setShowOutput((v) => !v)}
              className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
                showOutput
                  ? "border-success/50 bg-success/15 text-success"
                  : "border-border/30 text-muted-foreground"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-waveform-ch2" />
              {output.label} (CH2)
            </button>
          </div>
        </div>
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full">
          {/* Grid */}
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1="40" x2={w - 40} y1={h * f} y2={h * f} stroke="var(--canvas-grid)" strokeDasharray="3 6" />
          ))}
          {[0.2, 0.4, 0.6, 0.8].map((f) => (
            <line key={f} x1={40 + f * (w - 80)} x2={40 + f * (w - 80)} y1="20" y2={h - 20} stroke="var(--canvas-grid)" strokeDasharray="3 6" />
          ))}
          <line x1="40" x2={w - 40} y1={mid} y2={mid} stroke="var(--canvas-grid)" strokeWidth="1.5" />
          <text x="12" y={mid - amp + 4} fontSize="10" fill="var(--muted-foreground)" fontFamily="monospace">
            +1V
          </text>
          <text x="12" y={mid + amp + 4} fontSize="10" fill="var(--muted-foreground)" fontFamily="monospace">
            −1V
          </text>
          {showInput && (
            <polyline points={points(1, input.phase)} fill="none" stroke="var(--waveform-ch1)" strokeWidth="2.2" />
          )}
          {showOutput && (
            <polyline
              points={points(gain, input.phase + phase)}
              fill="none"
              stroke="var(--waveform-ch2)"
              strokeWidth="2.2"
            />
          )}
        </svg>
        <div className="mt-1 flex justify-between px-1 font-mono text-[10px] text-muted-foreground">
          <span>0 ms</span>
          <span>1.25 ms</span>
          <span>2.5 ms</span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
        <label className="block">
          <span className="mb-1.5 flex items-center justify-between text-sm">
            <span className="font-medium">Input frequency</span>
            <span className="font-mono text-primary">{freq} Hz</span>
          </span>
          <input
            type="range"
            min={100}
            max={10000}
            step={100}
            value={freq}
            onChange={(e) => setFreq(Number(e.target.value))}
            className="w-full accent-[var(--primary)]"
          />
          <span className="mt-1 flex justify-between font-mono text-[10px] text-muted-foreground">
            <span>100 Hz</span>
            <span>cutoff 1.59 kHz</span>
            <span>10 kHz</span>
          </span>
        </label>
        <div className="flex gap-2">
          <Badge tone="success">Gain {gain.toFixed(3)}</Badge>
          <Badge tone="info">Phase {phase.toFixed(1)}°</Badge>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        {freq === input.freq ? note : `At ${freq} Hz the output is ${(gain * input.amp).toFixed(2)} Vpp and lags by ${Math.abs(phase).toFixed(1)}°.`}
      </p>
    </div>
  );
}
