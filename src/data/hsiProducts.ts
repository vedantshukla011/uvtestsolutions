import type { BrandProduct } from "./brandsData";

const rows: Array<[string, string, string, number, string]> = [
  ["GTI6024H", "Fast-Charging Comprehensive Tester", "Compact tester for PD charger and adapter development, protocol checks and output measurements.", 3, "Charger & Adapter Testers"],
  ["GTI6026L", "Single-Channel Charger Tester", "Programmable-load tester for fast-charge protocol and output checks on chargers and adapters.", 4, "Charger & Adapter Testers"],
  ["GTI6026B", "Single-Channel Charger Tester", "Alternate form factor in the GTI6026 family for fast-charge protocol and output checks.", 4, "Charger & Adapter Testers"],
  ["GTI6027L", "Four-Channel Charger Tester", "Tests up to four charger boards or finished products with multi-protocol electronic loads.", 5, "Multi-Channel Testers"],
  ["GTI6027B", "Four-Channel Charger Tester", "Alternate form factor in the GTI6027 family for parallel charger and adapter testing.", 5, "Multi-Channel Testers"],
  ["GTI6028H", "High-Power Charger Tester", "Four-channel platform for higher-power chargers and adapters, with ripple and protection checks.", 6, "Multi-Channel Testers"],
  ["GTI6028A", "High-Power Charger Tester with AC Input", "Four-channel charger testing with AC-input measurement and output performance checks.", 7, "AC Input & Power Testing"],
  ["GTI6030H", "Multi-Port Charger Tester", "Tests charger ports and fast-charge protocols with output, over-current and short-circuit checks.", 8, "Multi-Channel Testers"],
  ["GTI6030A", "Multi-Port Charger Tester with AC Input", "Multi-port charger testing combined with AC-input measurement and protection checks.", 9, "AC Input & Power Testing"],
  ["GTI6031H", "Charger and Power-Bank Tester", "Multi-protocol platform for chargers and power banks with load, ripple, protection and cable checks.", 10, "Charger & Adapter Testers"],
  ["GTI6031H-4×2", "Synchronized Multi-Port Tester", "Four-by-two channel configuration for synchronized testing of multi-port chargers and power products.", 11, "Multi-Channel Testers"],
  ["GTI6131H", "AC-Input Charger Tester", "Adds AC-input parameter testing to charger and power-bank validation workflows.", 12, "AC Input & Power Testing"],
  ["GTI6031H-8×2", "Synchronized Multi-Port Tester", "Eight-by-two channel configuration for synchronized production testing of multi-port products.", 13, "Multi-Channel Testers"],
  ["GTI6131H-4×2", "Synchronized AC-Input Charger Tester", "Combines AC-input testing with synchronized multi-channel charger evaluation.", 14, "AC Input & Power Testing"],
  ["GTI6168", "Workstation Switching Tester", "Left/right workstation switching and multi-output testing for charger production checks.", 15, "Multi-Channel Testers"],
  ["GTI6321H", "Bidirectional Power Supply", "Programmable bidirectional supply for charge/discharge testing and power evaluation.", 16, "Bidirectional Supplies & Battery Simulators"],
  ["GTI6322H", "Bidirectional Power Supply", "Higher-capacity model in the GTI6321H/6322H/6323H bidirectional supply family.", 16, "Bidirectional Supplies & Battery Simulators"],
  ["GTI6323H", "Bidirectional Power Supply", "Model in the GTI6321H/6322H/6323H family for programmable charge and discharge testing.", 16, "Bidirectional Supplies & Battery Simulators"],
  ["GTI6331H-4×4", "Four-by-Four Bidirectional Supply", "Multi-channel bidirectional supply family for synchronized multi-port product testing.", 17, "Bidirectional Supplies & Battery Simulators"],
  ["GTI6332H-4×4", "Four-by-Four Bidirectional Supply", "Four-by-four channel configuration for multi-port power testing and evaluation.", 17, "Bidirectional Supplies & Battery Simulators"],
  ["GTI6333H-4×4", "Four-by-Four Bidirectional Supply", "Four-by-four channel model for synchronized bidirectional power testing.", 17, "Bidirectional Supplies & Battery Simulators"],
  ["GTI6531H", "Bidirectional Supply and Battery Simulator", "Combines programmable fast-charge loads and battery simulation for charger and power-bank test systems.", 18, "Bidirectional Supplies & Battery Simulators"],
  ["GTI6532H", "Bidirectional Supply and Battery Simulator", "System configuration for battery simulation and fast-charge load testing.", 18, "Bidirectional Supplies & Battery Simulators"],
  ["GTI6533H", "Bidirectional Supply and Battery Simulator", "Model in the GTI6531H/6532H/6533H family for integrated battery and charger testing.", 18, "Bidirectional Supplies & Battery Simulators"],
  ["GTI6631H", "Multi-Battery Test System", "Combines battery simulators, fast-charge loads and supplies for multi-product testing.", 19, "Bidirectional Supplies & Battery Simulators"],
  ["GTI6632H", "Multi-Battery Test System", "Multi-channel system configuration for battery simulation and fast-charge product testing.", 19, "Bidirectional Supplies & Battery Simulators"],
  ["GTI6633H", "Multi-Battery Test System", "Model in the GTI6631H/6632H/6633H family for production test system integration.", 19, "Bidirectional Supplies & Battery Simulators"],
  ["GTI6680", "Battery Simulator", "Programmable battery simulator for charge/discharge and battery-state testing.", 20, "Bidirectional Supplies & Battery Simulators"],
  ["GTS9881HP", "Fast-Charging Automated Test System", "Configurable production system combining fast-charge loads, power measurement and safety testing.", 22, "Automated Test Equipment"],
];

type Spec = { label: string; value: string };
const chargerProtocols = "QC 2.0/3.0/4.0; PD 3.0/3.1/3.2; PPS/AVS; PE 1.0/2.0; AFC/FCP/SCP; VOOC/SVOOC/VFCP/MiPPS";
const baseCharger = (channels: string, power = "0–240 W", steps = "35 steps", files = "120 sets", protocols = chargerProtocols): Spec[] => [
  { label: "Channels", value: channels },
  { label: "Supported protocols", value: protocols },
  { label: "Load range", value: `0–60 V · 0–10 A · ${power}` },
  { label: "Load modes", value: "CC / CV" },
  { label: "Voltage accuracy / resolution", value: "±0.1% FS · 1 mV" },
  { label: "Current accuracy / resolution", value: "±0.05% FS · 1 mA" },
  { label: "Ripple peak accuracy", value: "20 mV (0–3 V range)" },
  { label: "Test program capacity", value: `${steps} · ${files}` },
  { label: "Power input", value: "98–132 VAC or 195–264 VAC · 47–63 Hz" },
  { label: "Core functions", value: "Protocol detection, ripple, OCP, PDO/VDM, D+/D− and CC cable forward/reverse, pass/fail" },
  { label: "Triggering", value: "Plug-and-test; external trigger (model/option dependent)" },
];

const bidirectional = (channels: string, supply: string, steps: string, files: string): Spec[] => [
  { label: "Channels", value: channels },
  { label: "Load protocols", value: chargerProtocols },
  { label: "Load range", value: "0–60 V · 0–10 A · 0–240 W" },
  { label: "Bidirectional supply range", value: supply },
  { label: "Load modes", value: "CC / CV" },
  { label: "Accuracy", value: "Voltage ±0.1% FS · current ±0.05% FS" },
  { label: "Resolution", value: "Voltage 1 mV · current 1 mA" },
  { label: "Test program capacity", value: `${steps} · ${files}` },
  { label: "Core functions", value: "Charging/discharging, protocol detection, ripple, OCP, PDO, E-Marker and pass/fail" },
];

function technicalSpecs(model: string): Spec[] {
  if (model === "GTI6024H") return [
    ...baseCharger("1 × 2", "0–240 W"),
    { label: "Display", value: "7-inch TFT colour touchscreen · 800 × 480" },
    { label: "Power consumption", value: "25 VA" },
    { label: "Dimensions / weight", value: "310 × 275 × 135 mm · approx. 3.6 kg" },
  ];
  if (/^GTI6026/.test(model)) return [
    ...baseCharger("1", "0–65 W", "14 steps", "40 sets", "QC 2.0/3.0/4.0; PD 3.0/PPS; PE 1.0/2.0").filter((s) => s.label !== "Load range"),
    { label: "Load range", value: "0–30 V · 0–5 A · 0–65 W" },
    { label: "Cable outlet", value: model.endsWith("L") ? "Front panel" : "Rear panel" },
    { label: "Display", value: "7-inch TFT colour touchscreen · 800 × 480" },
    { label: "Power consumption", value: "20 VA" },
    { label: "Dimensions / weight", value: "310 × 275 × 135 mm · approx. 3.3 kg" },
  ];
  if (/^GTI6027/.test(model)) return [
    ...baseCharger("4", "0–65 W", "14 steps", "40 sets", "QC 2.0/3.0/4.0; PD 3.0/PPS; PE 1.0/2.0").filter((s) => s.label !== "Load range"),
    { label: "Load range", value: "0–30 V · 0–5 A · 0–65 W" },
    { label: "Cable outlet", value: model.endsWith("L") ? "Front panel" : "Rear panel" },
    { label: "Display", value: "7-inch TFT colour touchscreen · 800 × 480" },
    { label: "Power consumption", value: "20 VA" },
    { label: "Dimensions / weight", value: "310 × 275 × 135 mm · approx. 4.9 kg" },
  ];
  if (/^GTI6028/.test(model)) return [
    ...baseCharger("4", "0–150 W", "35 steps", "120 sets", model.endsWith("H") ? "QC 2.0/3.0/4.0; PD 3.0/PPS; PE 1.0/2.0" : chargerProtocols),
    { label: "Independent channel test", value: "Supported" },
    { label: "Display", value: "7-inch TFT colour touchscreen · 800 × 480" },
    { label: "Power consumption", value: "22 VA" },
    { label: "Dimensions / weight", value: "310 × 275 × 135 mm · approx. 5.7 kg" },
  ];
  if (/^GTI6030/.test(model)) return [
    ...baseCharger("4", "0–150 W", "35 steps", "120 sets", model.endsWith("H") ? "QC 2.0/3.0/4.0; PD 3.0/PPS; PE 1.0/2.0" : chargerProtocols),
    { label: "Multi-port test", value: "Sequential and synchronous testing" },
    { label: "Independent channel test", value: "Supported" },
    { label: "Display", value: "7-inch TFT colour touchscreen · 800 × 480" },
    { label: "Power input", value: "98–132 VAC or 195–264 VAC · 47–63 Hz" },
  ];
  if (/^GTI6031H/.test(model)) return [
    ...baseCharger(model.includes("8×2") ? "8 × 2" : model.includes("4×2") ? "4 × 2" : "4", "0–240 W", model.includes("8×2") ? "200 steps" : "35 steps", model.includes("8×2") ? "Unlimited" : "120 sets"),
    { label: "Multi-port test", value: "Sequential and synchronous testing" },
    { label: "Built-in E-Marker", value: "Supported" },
    { label: "Display", value: model.includes("4×2") || model.includes("8×2") ? "18.5-inch touchscreen" : "7-inch TFT colour touchscreen · 800 × 480" },
  ];
  if (/^GTI6131H/.test(model)) return [
    ...baseCharger(model.includes("4×2") ? "4 × 2" : "4", "0–240 W", model.includes("4×2") ? "200 steps" : "35 steps", model.includes("4×2") ? "Unlimited" : "120 sets"),
    { label: "AC input measurement accuracy", value: "Voltage/current/power/efficiency: ±(0.1% + 0.05% FS)" },
    { label: "Standby power accuracy", value: "10 mW (0–2 W range)" },
    { label: "AC measurement sockets", value: model.includes("4×2") ? "4-channel AC socket" : "AC input test" },
  ];
  if (model === "GTI6168") return [
    ...baseCharger("4 × 2 × 2", "0–240 W", "200 steps", "Unlimited"),
    { label: "AC input measurement accuracy", value: "Voltage/current/power/efficiency: ±(0.1% + 0.05% FS)" },
    { label: "Workstation switching", value: "Left/right switching supported" },
    { label: "Multi-port test", value: "Sequential/synchronous (synchronous option)" },
    { label: "Display", value: "18.5-inch full-metal touchscreen" },
    { label: "Power consumption", value: "28 VA" },
    { label: "Dimensions", value: "430 × 370 × 140 mm" },
  ];
  if (/^GTI632/.test(model)) {
    const supply = model === "GTI6321H" ? "0–20 V · 0–6 A · 0–100 W" : model === "GTI6322H" ? "0–30 V · 0–7 A · 0–150 W" : "0–50 V · 0–7 A · 0–240 W";
    return bidirectional("1 × 4", supply, "56 steps", "120 sets");
  }
  if (/^GTI633/.test(model)) {
    const supply = model.startsWith("GTI6331") ? "0–20 V · 0–6 A · 0–100 W" : model.startsWith("GTI6332") ? "0–30 V · 0–7 A · 0–150 W" : "0–50 V · 0–7 A · 0–240 W";
    return [...bidirectional("4 × 4", supply, "200 steps", "Unlimited"), { label: "Bidirectional supply modules", value: "4" }];
  }
  if (/^GTI653/.test(model)) {
    const supply = model === "GTI6531H" ? "0–20 V · 0–6 A · 0–100 W" : model === "GTI6532H" ? "0–30 V · 0–7 A · 0–150 W" : "0–50 V · 0–7 A · 0–240 W";
    return [...bidirectional("2 battery + 2 bidirectional power", supply, "200 steps", "Unlimited"), { label: "Battery simulator", value: "0–20 V · 0–10 A · 0–100 W" }, { label: "Power consumption / weight", value: "28 VA · approx. 13.5 kg" }];
  }
  if (/^GTI663/.test(model)) {
    const supply = model === "GTI6631H" ? "0–20 V · 0–6 A · 0–100 W" : model === "GTI6632H" ? "0–30 V · 0–7 A · 0–150 W" : "0–50 V · 0–7 A · 0–240 W";
    return [...bidirectional("4 battery + 4 bidirectional power", supply, "200 steps", "Unlimited"), { label: "Battery simulator", value: "0–20 V · 0–10 A · 0–100 W" }, { label: "Power consumption / weight", value: "28 VA · approx. 29 kg" }];
  }
  if (model === "GTI6680") return [
    { label: "Battery simulator modules", value: "4" },
    { label: "Voltage / current / power", value: "0–20 V · 0–10 A · 0–100 W" },
    { label: "Voltage accuracy / resolution", value: "±0.1% FS · 1 mV" },
    { label: "Current accuracy / resolution", value: "±0.05% FS · 1 mA; 1 µA resolution listed" },
    { label: "Power input", value: "98–132 VAC or 195–264 VAC · 47–63 Hz" },
    { label: "Power consumption", value: "28 VA" },
    { label: "Dimensions / weight", value: "455 × 445 × 110 mm · approx. 14.5 kg" },
  ];
  if (model === "GTS9881HP") return [
    { label: "Fast-charge loads", value: "8 independent loads · up to 240 W each" },
    { label: "Supported protocols", value: chargerProtocols },
    { label: "Power meters / hipot testers", value: "8 high-precision power meters · 8 hipot testers" },
    { label: "Programmable AC source", value: "2000 VA · 0–300 V" },
    { label: "Test functions", value: "Functional and hipot test, high/low AC test, sequential multi-port test, power measurement" },
    { label: "Reporting / integration", value: "Automatic test reports · MES connection supported" },
    { label: "Fixture", value: "Hipot + functional test · left/right workstations" },
  ];
  return [];
}

export const hsiProducts: BrandProduct[] = rows.map(([model, name, description, page, category]) => ({
  model,
  slug: model.toLowerCase().replaceAll("×", "x"),
  name,
  category,
  description,
  image: `/images/hsi/catalog-page-${page}.jpg`,
  priceNote: "Contact UV Test Solutions for configuration and pricing.",
  technicalSpecs: technicalSpecs(model),
}));
