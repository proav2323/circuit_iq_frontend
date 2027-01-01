import { Badge } from "@/components/ui/badge";
import { ScanLine, Sparkles } from "lucide-react";

export function HeroSchematic() {
  return (
    <div className="relative">
      <div className="rounded-2xl border border-border/25 bg-card p-4 shadow-2xl shadow-black/30">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-xs text-muted-foreground">
            rc_filter_photo.jpg
          </span>
          <Badge tone="success">Analyzed · 96%</Badge>
        </div>
        <div className="overflow-hidden rounded-lg border border-border/20 bg-canvas">
          <svg viewBox="0 0 560 320" className="grid-canvas w-full">
            {/* Wires */}
            <g stroke="var(--wire)" strokeWidth="2.5" fill="none">
              <line x1="40" y1="110" x2="150" y2="110" />
              <line x1="270" y1="110" x2="460" y2="110" />
              <polyline points="380,110 380,170" />
              <polyline points="380,196 380,250" />
              <line x1="150" y1="110" x2="150" y2="110" />
            </g>
            {/* Resistor */}
            <g stroke="var(--component)" strokeWidth="2.5" fill="none">
              <polyline points="150,110 162,110 168,94 180,126 192,94 204,126 216,94 228,126 240,110 270,110" />
            </g>
            {/* Capacitor */}
            <g stroke="var(--component)" strokeWidth="2.5" fill="none">
              <line x1="350" y1="170" x2="410" y2="170" />
              <line x1="350" y1="182" x2="410" y2="182" />
              <line x1="380" y1="182" x2="380" y2="196" />
            </g>
            {/* Ground */}
            <g stroke="var(--component)" strokeWidth="2.5" fill="none">
              <line x1="358" y1="250" x2="402" y2="250" />
              <line x1="368" y1="258" x2="392" y2="258" />
              <line x1="376" y1="266" x2="384" y2="266" />
            </g>
            {/* Nodes */}
            <circle cx="380" cy="110" r="4.5" fill="var(--node)" />
            <circle cx="40" cy="110" r="4" fill="var(--node)" />
            <circle cx="460" cy="110" r="4" fill="var(--node)" />
            {/* Terminal rings */}
            <circle
              cx="40"
              cy="110"
              r="9"
              fill="none"
              stroke="var(--wire)"
              strokeWidth="2"
            />
            <circle
              cx="460"
              cy="110"
              r="9"
              fill="none"
              stroke="var(--wire)"
              strokeWidth="2"
            />
            {/* Detection boxes */}
            <rect
              x="140"
              y="78"
              width="142"
              height="64"
              rx="8"
              fill="none"
              stroke="var(--primary)"
              strokeDasharray="5 4"
              strokeWidth="1.5"
            />
            <rect
              x="336"
              y="156"
              width="88"
              height="48"
              rx="8"
              fill="none"
              stroke="var(--info)"
              strokeDasharray="5 4"
              strokeWidth="1.5"
            />
            {/* Labels */}
            <text
              x="211"
              y="70"
              textAnchor="middle"
              fill="var(--primary)"
              fontSize="12"
              fontFamily="monospace"
            >
              R1 · 1 kΩ · 97%
            </text>
            <text
              x="380"
              y="226"
              textAnchor="middle"
              fill="var(--info)"
              fontSize="12"
              fontFamily="monospace"
            >
              C1 · 100 nF · 94%
            </text>
            <text
              x="40"
              y="90"
              textAnchor="middle"
              fill="var(--muted-foreground)"
              fontSize="12"
              fontFamily="monospace"
            >
              VIN
            </text>
            <text
              x="460"
              y="90"
              textAnchor="middle"
              fill="var(--muted-foreground)"
              fontSize="12"
              fontFamily="monospace"
            >
              VOUT
            </text>
            <text
              x="380"
              y="290"
              textAnchor="middle"
              fill="var(--muted-foreground)"
              fontSize="12"
              fontFamily="monospace"
            >
              GND
            </text>
          </svg>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Badge tone="info">
            <ScanLine className="h-3 w-3" /> RC Low-Pass Filter
          </Badge>
          <Badge>f_c = 1.59 kHz</Badge>
          <Badge>5 components</Badge>
        </div>
      </div>
      <div className="absolute -right-3 -bottom-4 hidden rounded-xl border border-primary/30 bg-surface-high px-3 py-2 text-xs shadow-xl sm:block">
        <span className="flex items-center gap-1.5 font-medium text-primary">
          <Sparkles className="h-3.5 w-3.5" /> AI: "R1 and C1 set the cutoff
          frequency."
        </span>
      </div>
    </div>
  );
}
