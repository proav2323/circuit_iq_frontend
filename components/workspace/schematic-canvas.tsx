import { Badge } from "@/components/ui/badge";

export function SchematicCanvas() {
  return (
    <div className="relative overflow-hidden rounded-lg border border-border/20 bg-canvas">
      <div className="absolute top-3 left-3 z-10 flex gap-2">
        <Badge tone="primary">Detected schematic</Badge>
        <Badge tone="success">5 / 5 parts matched</Badge>
      </div>
      <svg viewBox="0 0 660 360" className="grid-canvas w-full">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--wire)" />
          </marker>
        </defs>

        {/* Wires */}
        <g stroke="var(--wire)" strokeWidth="2.5" fill="none">
          <line x1="70" y1="140" x2="180" y2="140" />
          <line x1="320" y1="140" x2="500" y2="140" />
          <line x1="420" y1="140" x2="420" y2="200" />
          <line x1="420" y1="224" x2="420" y2="285" />
          <line x1="70" y1="140" x2="70" y2="285" />
          <line x1="70" y1="285" x2="420" y2="285" />
        </g>

        {/* Resistor R1 */}
        <g stroke="var(--component)" strokeWidth="2.5" fill="none">
          <polyline points="180,140 194,140 200,122 214,158 228,122 242,158 256,122 270,158 284,140 320,140" />
        </g>

        {/* Capacitor C1 */}
        <g stroke="var(--component)" strokeWidth="2.5" fill="none">
          <line x1="388" y1="200" x2="452" y2="200" />
          <line x1="388" y1="212" x2="452" y2="212" />
        </g>

        {/* Ground */}
        <g stroke="var(--component)" strokeWidth="2.5" fill="none">
          <line x1="396" y1="285" x2="444" y2="285" />
          <line x1="406" y1="294" x2="434" y2="294" />
          <line x1="415" y1="303" x2="425" y2="303" />
        </g>
        <g stroke="var(--wire)" strokeWidth="2.5" fill="none">
          <line x1="70" y1="285" x2="396" y2="285" />
        </g>

        {/* Nodes */}
        <circle cx="420" cy="140" r="5" fill="var(--node)" />
        <circle cx="70" cy="140" r="5" fill="var(--node)" />
        <circle cx="70" cy="285" r="5" fill="var(--node)" />
        <circle cx="420" cy="285" r="5" fill="var(--node)" />

        {/* Input source */}
        <g stroke="var(--component)" strokeWidth="2.5" fill="none">
          <circle cx="70" cy="140" r="15" fill="var(--canvas)" />
        </g>
        <path d="M62,140 q4,-7 8,0 t8,0" stroke="var(--component)" strokeWidth="2" fill="none" />

        {/* Output terminal */}
        <circle cx="500" cy="140" r="10" fill="none" stroke="var(--wire)" strokeWidth="2.5" />
        <circle cx="500" cy="140" r="4" fill="var(--node)" />

        {/* Detection boxes */}
        <rect x="170" y="106" width="160" height="68" rx="10" fill="var(--primary)" fillOpacity="0.06" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="6 4" />
        <rect x="374" y="184" width="92" height="44" rx="10" fill="var(--info)" fillOpacity="0.06" stroke="var(--info)" strokeWidth="1.5" strokeDasharray="6 4" />

        {/* Labels */}
        <g fontSize="13" fontFamily="monospace">
          <text x="250" y="98" textAnchor="middle" fill="var(--primary)">R1 · 1 kΩ · 97%</text>
          <text x="420" y="254" textAnchor="middle" fill="var(--info)">C1 · 100 nF · 94%</text>
          <text x="46" y="112" textAnchor="middle" fill="var(--muted-foreground)">VIN</text>
          <text x="500" y="112" textAnchor="middle" fill="var(--muted-foreground)">VOUT</text>
          <text x="420" y="336" textAnchor="middle" fill="var(--muted-foreground)">GND</text>
          <text x="250" y="182" textAnchor="middle" fill="var(--muted-foreground)" fontSize="11">NET_IN</text>
          <text x="470" y="182" textAnchor="middle" fill="var(--muted-foreground)" fontSize="11">NET_OUT</text>
        </g>
      </svg>
    </div>
  );
}
