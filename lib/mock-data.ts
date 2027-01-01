export type ComponentKind =
  | "resistor"
  | "capacitor"
  | "diode"
  | "led"
  | "source"
  | "ground"
  | "ic"
  | "transistor";

export interface DetectedComponent {
  id: string;
  designator: string;
  kind: ComponentKind;
  label: string;
  value: string;
  confidence: number;
  pins: string[];
  placement: string;
}

export interface Connection {
  from: string;
  to: string;
  net: string;
  note?: string;
}

export interface Calculation {
  name: string;
  formula: string;
  result: string;
  unit: string;
  description: string;
}

export interface CircuitError {
  severity: "error" | "warning" | "info";
  title: string;
  detail: string;
  rule: string;
  component: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: "Analyzed" | "Processing" | "Draft";
  updatedAt: string;
  components: number;
  confidence: number;
  imageName: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    id: "rc-low-pass-01",
    name: "RC Low-Pass Filter",
    description:
      "First-order passive filter that lets low frequencies pass and attenuates high frequencies.",
    status: "Analyzed",
    updatedAt: "2 hours ago",
    components: 6,
    confidence: 96,
    imageName: "rc_filter_photo.jpg",
    tags: ["Filter", "Analog", "Lab 3"],
  },
  {
    id: "ce-amplifier-02",
    name: "Common-Emitter Amplifier",
    description:
      "Single-stage BJT amplifier with voltage-divider bias and AC coupling capacitors.",
    status: "Analyzed",
    updatedAt: "Yesterday",
    components: 11,
    confidence: 91,
    imageName: "bjt_amp_scan.png",
    tags: ["Amplifier", "BJT", "Coursework"],
  },
  {
    id: "half-wave-rectifier-03",
    name: "Half-Wave Rectifier",
    description:
      "Diode rectifier with smoothing capacitor and resistive load. From a textbook diagram.",
    status: "Processing",
    updatedAt: "3 days ago",
    components: 5,
    confidence: 84,
    imageName: "rectifier_diagram.png",
    tags: ["Power", "Diode"],
  },
  {
    id: "led-driver-04",
    name: "LED Indicator Driver",
    description:
      "5 V supply driving a green LED through a current-limiting resistor.",
    status: "Draft",
    updatedAt: "Last week",
    components: 4,
    confidence: 0,
    imageName: "led_driver.jpg",
    tags: ["Indicator", "DC"],
  },
];

export const projectAnalysis: Record<
  string,
  {
    title: string;
    configuration: string;
    summary: string;
    components: DetectedComponent[];
    connections: Connection[];
    calculations: Calculation[];
    errors: CircuitError[];
    spice: string;
    input: { label: string; freq: number; amp: number; phase: number };
    output: { label: string; gain: number; phase: number };
    waveformNote: string;
  }
> = {
  "rc-low-pass-01": {
    title: "RC Low-Pass Filter",
    configuration: "First-order passive RC low-pass filter",
    summary:
      "Resistor R1 and capacitor C1 form a frequency-dependent voltage divider. The output is taken across C1. At low frequencies the capacitor is nearly open, so Vout ≈ Vin. Above the cutoff frequency the capacitor shunts signal to ground. The cutoff frequency is 1 / (2π·R1·C1) ≈ 1.59 kHz.",
    components: [
      {
        id: "c1",
        designator: "R1",
        kind: "resistor",
        label: "R1",
        value: "1 kΩ",
        confidence: 97,
        pins: ["1", "2"],
        placement: "Series, between VIN and VOUT",
      },
      {
        id: "c2",
        designator: "C1",
        kind: "capacitor",
        label: "C1",
        value: "100 nF",
        confidence: 94,
        pins: ["1", "2"],
        placement: "Shunt, from VOUT to GND",
      },
      {
        id: "c3",
        designator: "VIN",
        kind: "source",
        label: "VIN",
        value: "1 Vpp, 1 kHz sine",
        confidence: 92,
        pins: ["+", "−"],
        placement: "Input terminal",
      },
      {
        id: "c4",
        designator: "VOUT",
        kind: "led",
        label: "VOUT",
        value: "Output terminal",
        confidence: 90,
        pins: ["out"],
        placement: "Output node",
      },
      {
        id: "c5",
        designator: "GND",
        kind: "ground",
        label: "GND",
        value: "0 V reference",
        confidence: 99,
        pins: ["0"],
        placement: "Reference node",
      },
    ],
    connections: [
      { from: "VIN+", to: "R1.1", net: "NET_IN", note: "Input signal" },
      { from: "R1.2", to: "C1.1", net: "NET_OUT", note: "Output node" },
      { from: "C1.2", to: "GND", net: "GND", note: "Reference" },
      { from: "VIN−", to: "GND", net: "GND" },
    ],
    calculations: [
      {
        name: "Cutoff frequency",
        formula: "f_c = 1 / (2π · R1 · C1)",
        result: "1.59",
        unit: "kHz",
        description: "−3 dB point of the filter.",
      },
      {
        name: "Time constant",
        formula: "τ = R1 · C1",
        result: "0.1",
        unit: "ms",
        description: "Time for C1 to charge to 63.2 %.",
      },
      {
        name: "Gain at 1 kHz",
        formula: "|H(f)| = 1 / √(1 + (f/f_c)²)",
        result: "0.846",
        unit: "V/V",
        description: "Output amplitude at the test frequency.",
      },
      {
        name: "Output amplitude at 1 kHz",
        formula: "Vout = Vin · |H(f)|",
        result: "0.846",
        unit: "Vpp",
        description: "Input is 1 Vpp.",
      },
      {
        name: "Phase shift at 1 kHz",
        formula: "φ = −arctan(f / f_c)",
        result: "−32.1",
        unit: "deg",
        description: "Output lags the input.",
      },
    ],
    errors: [
      {
        severity: "warning",
        title: "No reverse protection on input",
        detail:
          "The input terminal has no series current limit. A reversed source can damage the circuit in hardware.",
        rule: "ERC-014",
        component: "VIN",
      },
      {
        severity: "warning",
        title: "Capacitor voltage rating not specified",
        detail:
          "C1 needs a rating above the peak input voltage. The diagram gives no rating.",
        rule: "ERC-021",
        component: "C1",
      },
      {
        severity: "info",
        title: "Output is loaded directly",
        detail:
          "Any load below 10 kΩ will move the cutoff frequency. Add a buffer for low-impedance loads.",
        rule: "ERC-030",
        component: "VOUT",
      },
    ],
    spice: `* CircuitIQ generated netlist
* Circuit: RC Low-Pass Filter
* Generated: 2027-01-01

VIN  net_in 0 SIN(0 1 1k)
R1   net_in net_out 1k
C1   net_out 0 100n

.AC DEC 50 10 100k
.TRAN 10u 2m 0 10u
.PROBE V(net_in) V(net_out)
.END`,
    input: { label: "VIN", freq: 1000, amp: 1, phase: 0 },
    output: { label: "VOUT", gain: 0.846, phase: -32.1 },
    waveformNote:
      "At 1 kHz the output is 0.846 Vpp and lags the input by 32.1°. Raise the frequency above 1.59 kHz to see the signal drop below −3 dB.",
  },
};

export const defaultAnalysis = projectAnalysis["rc-low-pass-01"];

export function getAnalysis(id: string) {
  return projectAnalysis[id] ?? defaultAnalysis;
}

export const aiSuggestions = [
  "Explain this circuit in simple words.",
  "What does R1 do?",
  "What is the cutoff frequency?",
  "What happens at 5 kHz?",
  "Find possible errors.",
];

export const aiAnswer = (question: string): string => {
  const q = question.toLowerCase();
  if (q.includes("cutoff") || q.includes("frequency")) {
    return "The cutoff frequency is f_c = 1 / (2π·R1·C1). With R1 = 1 kΩ and C1 = 100 nF: f_c ≈ 1591.5 Hz. At this frequency the output falls to 0.707 of the input, and the output lags by 45°.";
  }
  if (q.includes("r1")) {
    return "R1 limits the current that charges C1. Together with C1 it sets the time constant τ = R1·C1 = 0.1 ms. A larger R1 lowers the cutoff frequency, but it also makes the filter more sensitive to load current.";
  }
  if (q.includes("5k") || q.includes("5 k")) {
    return "At 5 kHz the ratio f / f_c = 3.14. The gain is 1 / √(1 + 3.14²) ≈ 0.303, so the output drops to about 0.30 Vpp. The signal is attenuated by more than 10 dB.";
  }
  if (q.includes("error") || q.includes("wrong") || q.includes("problem")) {
    return "CircuitIQ found 2 warnings and 1 info note. The input has no series current limit (ERC-014). C1 has no voltage rating shown (ERC-021). Low-impedance loads will move the cutoff frequency (ERC-030). Open the Errors tab for details.";
  }
  if (q.includes("explain") || q.includes("simple") || q.includes("what is")) {
    return "This is an RC low-pass filter. R1 sits in series with the signal, and C1 sits from the output to ground. Low-frequency signals pass through R1 to VOUT. High-frequency signals charge C1 and are shunted to ground. It removes noise and smooths signals.";
  }
  return "I read the circuit as a first-order RC low-pass filter (R1 = 1 kΩ, C1 = 100 nF). The cutoff is 1.59 kHz. Ask me about a component, the cutoff frequency, the waveform, or possible errors.";
};

export const featureList = [
  {
    icon: "ScanLine",
    title: "Detect components",
    text: "Upload a photo or a diagram. CircuitIQ finds resistors, capacitors, diodes, transistors and ICs.",
  },
  {
    icon: "TextSearch",
    title: "Read values and labels",
    text: "It reads designators and values such as R1 = 1 kΩ, then shows a confidence score for each one.",
  },
  {
    icon: "Waypoints",
    title: "Rebuild connections",
    text: "It traces wires and nodes, then builds a netlist that you can check and correct.",
  },
  {
    icon: "CircuitBoard",
    title: "Identify the circuit",
    text: "It names the circuit configuration, for example a low-pass filter or a common-emitter amplifier.",
  },
  {
    icon: "MessageSquareText",
    title: "Ask AI questions",
    text: "Ask why a part is there, what a node does, or what happens when the input changes.",
  },
  {
    icon: "Calculator",
    title: "Get the numbers",
    text: "See cutoff frequency, gain, phase shift and current with the formula for each result.",
  },
  {
    icon: "FlaskConical",
    title: "Simulate with SPICE",
    text: "Generate a SPICE netlist and view input and output waveforms in an oscilloscope view.",
  },
  {
    icon: "ShieldAlert",
    title: "Find errors",
    text: "Electrical rule checks flag missing limits, wrong polarity, missing ratings and overloads.",
  },
  {
    icon: "FileText",
    title: "Save reports",
    text: "Keep every experiment and export a clean report for your lab file or assignment.",
  },
];
