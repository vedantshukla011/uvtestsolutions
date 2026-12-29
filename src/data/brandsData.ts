import keysightLogo from "@/assets/brands/keysight.png";
import tektronixLogo from "@/assets/brands/tektronix.png";
import keithleyLogo from "@/assets/brands/keithley.png";
import wellerLogo from "@/assets/brands/weller.png";
import metrelLogo from "@/assets/brands/metrel.png";
import flukeLogo from "@/assets/brands/fluke.png";
import insizeLogo from "@/assets/brands/insize.png";
import siglentLogo from "@/assets/brands/siglent.png";
import mitutoyoLogo from "@/assets/brands/mitutoyo.png";
import rigolLogo from "@/assets/brands/rigol.png";
import unitLogo from "@/assets/brands/uni-t.png";
import owonLogo from "@/assets/brands/owon.png";
import hantekLogo from "@/assets/brands/hantek.png";
import hakkoLogo from "@/assets/brands/hakko.png";
import itechLogo from "@/assets/brands/itech.png";
import gwinstekLogo from "@/assets/brands/gwinstek.png";
import testoLogo from "@/assets/brands/testo.png";
import htcLogo from "@/assets/brands/htc.png";
import rishabhLogo from "@/assets/brands/rishabh.png";
import bakonLogo from "@/assets/brands/bakon.png";
import scientechLogo from "@/assets/brands/scientech.png";
import jomaLogo from "@/assets/brands/joma.png";
import embuiltLogo from "@/assets/brands/embuilt.png";
import rionLogo from "@/assets/brands/rion.gif";
import vaisalaLogo from "@/assets/brands/vaisala.svg";
import yokogawaLogo from "@/assets/brands/yokogawa.svg";
import niLogo from "@/assets/brands/ni.svg";
import micsigLogo from "@/assets/brands/micsig.png";
import hsiLogo from "@/assets/brands/hsi.png";
import { micsigProbeProducts } from "./micsigProducts";
import wocenLogo from "@/assets/brands/wocen.png.asset.json";
import wocenWb5000 from "@/assets/products/wocen/wb5000.jpg.asset.json";
import wocenWb3000 from "@/assets/products/wocen/wb3000.jpg.asset.json";
import wocenHb from "@/assets/products/wocen/hb.jpg.asset.json";
import flirLogo from "@/assets/brands/flir.png.asset.json";
import flirC5 from "@/assets/products/flir/c5.png.asset.json";
import flirTg165x from "@/assets/products/flir/tg165x.png.asset.json";
import flirE76 from "@/assets/products/flir/e76.png.asset.json";
import flirE8pro from "@/assets/products/flir/e8pro.png.asset.json";
import { extechProducts } from "./extechProducts";
import { tektronixDpoProducts } from "./tektronixDpoProducts";
import { hsiProducts } from "./hsiProducts";

const hostedWocenAsset = (url: string) => new URL(url, "https://uvtestsolutions.lovable.app").href;
const extechLogo = "https://www.extech.com/globalassets/extech-logo-white.svg?quality=80&width=962";

export interface BrandCategory {
  title: string;
  desc: string;
}
export interface BrandModel {
  id: string;
  title: string;
  desc: string;
  tags: string[];
  image?: string;
}
export interface BrandProduct {
  model: string;
  name?: string;
  category: string;
  description: string;
  priceInr?: number;
  mrpInr?: number;
  price?: number;
  priceCurrency?: "INR" | "USD";
  priceNote?: string;
  stockQty?: number;
  datasheetUrl?: string;
  officialPriceUrl?: string;
  image: string;
  slug?: string;
  technicalSpecs?: Array<{ label: string; value: string }>;
}
export interface Brand {
  slug: string;
  name: string;
  logo: string;
  tagline: string;
  origin: string;
  founded?: string;
  authorisedDistributor?: boolean;
  specialty: string;
  parent?: string;
  popularIn?: string;
  knownFor?: string;
  about: string[];
  categories?: BrandCategory[];
  models?: BrandModel[];
  products?: BrandProduct[];
}

export const brands: Brand[] = [
  {
    slug: "micsig",
    name: "Micsig",
    authorisedDistributor: true,
    logo: micsigLogo,
    tagline:
      "Fibre-optically isolated tablet oscilloscopes and high-voltage probes — safe measurements on live circuits.",
    origin: "Shenzhen, China",
    founded: "2013",
    specialty: "Isolated & tablet oscilloscopes, HV differential and current probes",
    parent: "Shenzhen Micsig Electronics Co., Ltd.",
    popularIn: "EV & power electronics, inverters, motor drives, education",
    knownFor: "Battery-powered tablet oscilloscopes with fully isolated channels",
    about: [
      "Micsig, founded in Shenzhen in 2013, made its name rethinking the oscilloscope form factor: fully isolated, battery-powered tablet oscilloscopes that can safely ride on high-voltage, floating circuits found in EV drivetrains, inverters and motor drives.",
      "The portfolio spans the TO series tablet oscilloscopes (8-bit and 12-bit high-resolution), STO series bench oscilloscopes, high-voltage differential probes, AC/DC and Rogowski current probes, and optical-fibre isolated probe systems — eliminating ground-loop and safety risks in power-electronics debugging.",
      "UV Test Solutions supplies Micsig instruments across India for EV and power-electronics R&D, inverter and motor-drive testing, education labs and field service teams — with warranty, calibration and after-sales support.",
    ],
    categories: [
      { title: "Tablet Oscilloscopes", desc: "TO series battery-powered, fully isolated touch-screen oscilloscopes." },
      { title: "Bench Oscilloscopes", desc: "STO series and 12-bit high-resolution bench DSOs." },
      { title: "High-Voltage Differential Probes", desc: "HDP series probes for safe measurements up to several kilovolts." },
      { title: "Current Probes", desc: "AC/DC current probes and Rogowski coils for power measurements." },
      { title: "Optical-Fibre Isolated Probes", desc: "Fibre-optic isolation systems for high-voltage, floating measurements." },
      { title: "Handheld & Automotive Scopes", desc: "Portable and automotive-diagnostic oscilloscopes for field service." },
    ],
    models: [
      { id: "TO1104", title: "4-Channel Tablet Oscilloscope", desc: "100 MHz, 4 fully isolated channels with an 8-inch multi-touch screen and built-in battery for safe floating measurements.", tags: ["100 MHz", "4 isolated ch", "Battery powered"] },
      { id: "TO2104", title: "High-Bandwidth Tablet Oscilloscope", desc: "200 MHz tablet oscilloscope with isolated channels and touch operation for power-electronics debugging.", tags: ["200 MHz", "Isolated ch", "Touch screen"] },
      { id: "TO3000 Series", title: "12-Bit High-Resolution Tablet Oscilloscope", desc: "12-bit high-resolution tablet oscilloscopes for low-level signal detail in power and semiconductor testing.", tags: ["12-bit", "High resolution", "Isolated"] },
      { id: "STO1104C Plus", title: "Bench Oscilloscope", desc: "Compact bench oscilloscope with large display and deep memory for education and production test.", tags: ["100 MHz", "Bench", "Deep memory"] },
      { id: "HDP2700", title: "High-Voltage Differential Probe", desc: "Differential probe for safe high-voltage measurements on buses, IGBTs and floating circuits.", tags: ["High voltage", "Differential", "IGBT/bus"] },
      { id: "CP5030A", title: "AC/DC Current Probe", desc: "AC/DC current probe for inverter, motor-drive and power-supply current waveforms.", tags: ["AC/DC", "30 A", "50 MHz"] },
    ],
    products: micsigProbeProducts,
  },
  {
    slug: "fluke",
    name: "Fluke Corporation",
    logo: flukeLogo,
    tagline:
      "The yellow multimeter every electrician recognizes — rugged, reliable field test tools since 1948.",
    origin: "Everett, Washington, USA",
    founded: "1948",
    specialty: "Rugged field test & measurement",
    parent: "Fortive Corporation",
    popularIn: "Electrical maintenance, industrial plants, calibration",
    knownFor: "Rugged CAT III/IV field reliability",
    about: [
      "Fluke Corporation has built rugged, field-ready test instruments since 1948, and its yellow-cased multimeters have become almost synonymous with the profession of electrical testing and maintenance itself.",
      "Fluke's product range covers digital multimeters, clamp meters, thermal imaging cameras, insulation and earth testers, and process calibrators — all built to survive drops, dust and the CAT III/IV environments found on real industrial sites.",
      "UV Test Solutions supplies genuine Fluke test tools to electrical contractors, facility maintenance teams, industrial plants and calibration labs across India.",
    ],
    categories: [
      { title: "Digital Multimeters", desc: "True-RMS handheld and industrial multimeters." },
      { title: "Clamp Meters", desc: "AC/DC current clamp meters for electrical maintenance." },
      { title: "Thermal Imagers", desc: "Infrared cameras for electrical and mechanical inspection." },
      { title: "Insulation & Earth Testers", desc: "Insulation resistance and ground testing instruments." },
      { title: "Process Calibrators", desc: "Multifunction calibrators for instrumentation loops." },
    ],
    models: [
      { id: "Fluke 87V", title: "Industrial True-RMS Multimeter", desc: "The reference multimeter for industrial electricians, valued for its accuracy, ruggedness and true-RMS measurement.", tags: ["True RMS", "CAT IV 600V", "6000 count display"] },
      { id: "Fluke 117", title: "Electrician's True-RMS Multimeter", desc: "A compact, non-contact voltage-detecting multimeter built specifically for residential/commercial electricians.", tags: ["Non-contact V detect", "True RMS", "Auto-range"] },
      { id: "Fluke Ti300", title: "Thermal Imaging Camera", desc: "A high-resolution thermal camera for electrical panel and mechanical inspection with Fluke Connect integration.", tags: ["320x240 resolution", "Multi-mode focus", "Fluke Connect"] },
      { id: "Fluke 376 FC", title: "True-RMS AC/DC Clamp Meter", desc: "A clamp meter with iFlex flexible current probe support and wireless Fluke Connect data sharing.", tags: ["AC/DC clamp", "iFlex compatible", "Wireless data"] },
      { id: "Fluke 1587 FC", title: "Insulation Multimeter", desc: "Combines a full digital multimeter with an insulation resistance tester for one-tool troubleshooting.", tags: ["Insulation to 2000MΩ", "True RMS DMM", "Fluke Connect"] },
    ],
  },
  {
    slug: "keysight",
    name: "Keysight Technologies",
    logo: keysightLogo,
    tagline: "Global leader in electronic design and test solutions for R&D, manufacturing and services.",
    origin: "Santa Rosa, California, USA",
    founded: "2014 (spun off from Agilent)",
    specialty: "High-end oscilloscopes, signal & network analyzers",
    parent: "Keysight Technologies Inc.",
    popularIn: "R&D labs, semiconductor, telecom, aerospace",
    knownFor: "Premium T&M and 5G/wireless test",
    about: [
      "Keysight Technologies delivers premium test and measurement instruments used by R&D labs, semiconductor fabs and communications engineers worldwide.",
      "The portfolio spans InfiniiVision and Infiniium oscilloscopes, PXA/UXA signal analyzers, PNA vector network analyzers, and precision waveform and DC sources.",
      "UV Test Solutions distributes Keysight oscilloscopes, spectrum & network analyzers, waveform generators and power supplies across India.",
    ],
    categories: [
      { title: "Oscilloscopes", desc: "InfiniiVision 1000/2000/3000/4000 X-Series and Infiniium high-BW scopes." },
      { title: "Signal Analyzers", desc: "PXA, UXA and CXA spectrum & signal analyzers." },
      { title: "Network Analyzers", desc: "PNA, ENA vector network analyzers to mmWave." },
      { title: "Waveform Generators", desc: "Trueform arbitrary waveform / function generators." },
      { title: "DC Power Supplies", desc: "Bench and modular precision DC sources." },
    ],
    models: [
      { id: "DSOX1204G", title: "InfiniiVision 1000 X-Series Oscilloscope", desc: "Entry-level 4-channel scope with built-in WaveGen, ideal for education and R&D benches.", tags: ["70–200 MHz", "4 channels", "WaveGen"] },
      { id: "DSOX3024T", title: "InfiniiVision 3000T X-Series", desc: "Capacitive touch mainstream scope with zone trigger and MegaZoom IV memory.", tags: ["200 MHz–1 GHz", "Touchscreen", "Zone trigger"] },
      { id: "34461A", title: "Truevolt 6½-Digit Digital Multimeter", desc: "Precision bench DMM with graphical display for R&D and production test.", tags: ["6½ digit", "Data logging", "USB/LAN"] },
      { id: "N6705C", title: "DC Power Analyzer", desc: "Modular 4-slot power analyzer for characterizing battery-powered devices.", tags: ["4-slot modular", "Scope view", "Data logging"] },
      { id: "EDU33212A", title: "Trueform Waveform Generator", desc: "20 MHz 2-channel AWG with true-arb technology.", tags: ["20 MHz", "2 channel", "True-arb"] },
    ],
  },
  {
    slug: "tektronix",
    name: "Tektronix",
    logo: tektronixLogo,
    tagline: "Pioneer of the oscilloscope — trusted benchtop and portable test instruments for six decades.",
    origin: "Beaverton, Oregon, USA",
    founded: "1946",
    specialty: "Oscilloscopes and signal analyzers",
    popularIn: "Design, embedded, power & serial-bus debug",
    knownFor: "Signal integrity and high-speed serial",
    about: [
      "Tektronix invented the modern oscilloscope and continues to lead in signal integrity, high-speed serial and power measurement.",
      "The lineup spans TBS entry scopes, MDO/MSO mixed-signal scopes, and high-BW real-time and sampling oscilloscopes.",
      "UV Test Solutions supplies Tektronix bench and portable oscilloscopes, arbitrary function generators and probes across India.",
    ],
    categories: [
      { title: "1 Series DPO Oscilloscopes", desc: "Tektronix 12-bit 1 Series DPO models in 50, 70 and 100 MHz configurations, with optional built-in arbitrary function generator." },
      { title: "Basic Oscilloscopes", desc: "TBS1000/2000 series entry-level bench scopes." },
      { title: "Mixed Signal Scopes", desc: "MSO/MDO 2/3/4/5/6 Series for embedded debug." },
      { title: "Arbitrary Function Generators", desc: "AFG31000 series with 14-bit resolution." },
      { title: "Digital Multimeters", desc: "DMM 4000/6500/7510 series bench meters." },
      { title: "Probes & Accessories", desc: "Passive, active, differential and current probes." },
    ],
    models: [
      { id: "TBS1052C", title: "Basic Oscilloscope", desc: "50 MHz, 2-channel starter scope for education and general purpose bench use.", tags: ["50 MHz", "1 GS/s", "USB"] },
      { id: "MSO24 2-BW-200", title: "2 Series MSO", desc: "Ultra-portable mixed-signal scope with capacitive touch and 4 analog + 16 digital channels.", tags: ["200 MHz", "4 analog + 16 digital", "Portable"] },
      { id: "MDO34 3-BW-1000", title: "3 Series MDO", desc: "Mixed-domain scope with built-in spectrum analyzer up to 3 GHz.", tags: ["1 GHz", "Spectrum analyzer", "AFG option"] },
      { id: "AFG31052", title: "Arbitrary Function Generator", desc: "50 MHz 2-channel AFG with capacitive touchscreen and InstaView.", tags: ["50 MHz", "2 channel", "Touchscreen"] },
      { id: "DMM6500", title: "6½-Digit Bench DMM", desc: "Touchscreen bench multimeter with 15 measurement functions.", tags: ["6½ digit", "Touchscreen", "Graphing"] },
    ],
    products: tektronixDpoProducts,
  },
  {
    slug: "hsi",
    name: "HSI (Hansheng Industrial)",
    logo: hsiLogo,
    tagline: "Fast-charging testers and automated test systems for charger, power-bank and adapter production.",
    origin: "China",
    specialty: "Fast-charge protocol test, power testing and production ATE",
    popularIn: "USB-C chargers, adapters, power banks, cables and multi-port products",
    knownFor: "Multi-channel charging test and configurable production-line systems",
    about: [
      "HSI (Hansheng Industrial) manufactures fast-charging measurement instruments and automated test equipment for charger and energy-storage production.",
      "Its range covers bench testers for voltage, current, ripple, protection and fast-charge protocols; multi-channel systems for parallel testing; bidirectional supplies and battery simulators; and configurable automated test equipment.",
      "UV Test Solutions offers HSI equipment for product validation and production-line quality control. Contact us to match a model and channel configuration to your test requirements.",
    ],
    categories: [
      { title: "Charger & Adapter Testers", desc: "Bench instruments for fast-charge protocol, output, ripple, protection and cable tests." },
      { title: "Multi-Channel Testers", desc: "Synchronized multi-port testing for chargers, power banks and other products." },
      { title: "AC Input & Power Testing", desc: "Test charging products under AC input and measure electrical performance." },
      { title: "Bidirectional Supplies & Battery Simulators", desc: "Programmable charge/discharge and battery simulation for development and production." },
      { title: "Automated Test Equipment", desc: "Configurable systems for charger and power-bank production lines, test reporting and integration." },
    ],
    products: hsiProducts,
  },
  {
    slug: "keithley",
    name: "Keithley Instruments",
    logo: keithleyLogo,
    tagline: "Low-level precision DC and sensitive current measurement specialists.",
    origin: "Cleveland, Ohio, USA",
    founded: "1946",
    specialty: "SourceMeters, electrometers, DMMs",
    parent: "Tektronix (Fortive)",
    popularIn: "Semiconductor, materials, university research",
    knownFor: "Femto-amp / low-current measurement",
    about: [
      "Keithley (a Tektronix company) is the reference for low-current, high-resistance and precision DC test — the go-to brand for semiconductor and materials characterization.",
      "SMU SourceMeters, electrometers, nanovoltmeters and 7½-digit DMMs form the backbone of many R&D labs.",
      "UV Test Solutions supplies Keithley SourceMeter SMUs, DMMs and electrometers to research labs and semiconductor test facilities in India.",
    ],
    categories: [
      { title: "SourceMeter SMUs", desc: "2400, 2450, 2600B and 2650A Series SMUs." },
      { title: "Electrometers", desc: "6517B high-resistance / femto-amp electrometer." },
      { title: "Precision DMMs", desc: "DMM6500 and DMM7510 graphical touch DMMs." },
      { title: "Nanovoltmeters", desc: "2182A low-noise nanovoltmeter." },
      { title: "Switch Systems", desc: "Series 3700A system switch/multimeter." },
    ],
    models: [
      { id: "2450", title: "Touchscreen SourceMeter SMU", desc: "200 V / 1 A four-quadrant SMU with graphical touchscreen and TSP scripting.", tags: ["200 V / 1 A", "Touchscreen", "TSP"] },
      { id: "2400", title: "Classic SourceMeter", desc: "The industry-standard 200 V / 1 A SMU for semiconductor I-V characterization.", tags: ["200 V", "1 A", "I-V curves"] },
      { id: "DMM7510", title: "7½-Digit Graphical DMM", desc: "Digitizing 7½-digit DMM with 1 MS/s waveform capture.", tags: ["7½ digit", "1 MS/s digitizer", "Touchscreen"] },
      { id: "6517B", title: "High-Resistance Electrometer", desc: "Measures currents down to <1 fA and resistance to 10¹⁶ Ω.", tags: ["Femto-amp", "10¹⁶ Ω", "1 kV source"] },
      { id: "2182A", title: "Nanovoltmeter", desc: "Low-noise nanovoltmeter for thermoelectric and low-level DC voltage measurement.", tags: ["1 nV resolution", "Low noise", "Delta mode"] },
    ],
  },
  {
    slug: "weller",
    name: "Weller",
    logo: wellerLogo,
    tagline: "The world's soldering standard since 1945 — professional soldering, desoldering and rework.",
    origin: "Besigheim, Germany",
    founded: "1945",
    specialty: "Soldering & desoldering stations, rework",
    parent: "Apex Tool Group",
    popularIn: "EMS lines, electronics repair, aerospace",
    knownFor: "ESD-safe professional soldering",
    about: [
      "Weller has set the industry standard for soldering technology for over 75 years, with ESD-safe stations trusted on electronics manufacturing lines globally.",
      "The range covers entry stations (WE 1010), production platforms (WT / WX series), smart soldering (WXsmart), hot-air rework, desoldering and fume extraction.",
      "UV Test Solutions supplies the complete Weller range across India.",
    ],
    categories: [
      { title: "Soldering Stations", desc: "WE 1010, WT, WX and WXsmart series." },
      { title: "Desoldering Tools", desc: "Desoldering guns and pumps for rework." },
      { title: "Hot-Air Rework", desc: "SMD rework stations for repair benches." },
      { title: "Fume Extraction", desc: "Zero Smog fume extractors for solder fumes." },
      { title: "Tips & Accessories", desc: "Genuine XNT, XT, ET series soldering tips." },
    ],
    models: [
      { id: "WE 1010", title: "70W Digital Soldering Station", desc: "Entry-level ESD-safe soldering station with password lock and standby.", tags: ["70 W", "ESD safe", "Digital"] },
      { id: "WT 1010", title: "70W Compact Station", desc: "Compact single-channel station with active tip technology.", tags: ["70 W", "Active tip", "Compact"] },
      { id: "WX 2021", title: "2-Channel 240W Station", desc: "Professional 2-channel station for high-throughput rework and production.", tags: ["240 W", "2 channels", "Touchscreen"] },
      { id: "WXsmart", title: "Smart Soldering Platform", desc: "IoT-enabled soldering station with process traceability.", tags: ["IoT", "Traceable", "Smart"] },
      { id: "Zero Smog 4V", title: "Fume Extraction Unit", desc: "4-station fume extractor keeping benches clean and compliant.", tags: ["4 stations", "HEPA", "Quiet"] },
    ],
  },
  {
    slug: "metrel",
    name: "Metrel",
    logo: metrelLogo,
    tagline: "European specialist in electrical safety, PV and EV charger testing.",
    origin: "Horjul, Slovenia",
    founded: "1957",
    specialty: "Installation, PV & EV charger testers",
    popularIn: "EV infrastructure, solar PV, plant safety",
    knownFor: "PV & EV charger compliance testing",
    about: [
      "Metrel is a European leader in electrical safety testing, including PV / solar installation testers and EV charger analyzers compliant with the latest IEC standards.",
      "Its instruments cover installation safety, machine safety, insulation & earth, power quality, PV and EV chargers.",
      "UV Test Solutions is a partner for Metrel MI 3108 EurotestPV, MI 3132 EV Tester and the full range across India.",
    ],
    categories: [
      { title: "PV Testers", desc: "EurotestPV series solar installation testers." },
      { title: "EV Charger Testers", desc: "MI 3152 / 3132 for AC/DC EVSE compliance." },
      { title: "Installation Testers", desc: "MI 3155 EurotestXD multifunction installation tester." },
      { title: "Machine Safety Testers", desc: "MI 3394 CE MultiTesterXA." },
      { title: "Power Quality Analyzers", desc: "MI 2892 PowerMaster three-phase analyzer." },
    ],
    models: [
      { id: "MI 3108", title: "EurotestPV Solar Tester", desc: "All-in-one PV performance and safety tester with I-V curve tracing.", tags: ["I-V curve", "PV safety", "IEC 62446"] },
      { id: "MI 3132", title: "EV Tester", desc: "Compact EV charger tester for AC/DC EVSE compliance and fault simulation.", tags: ["Mode 3 & 4", "PP/CP simulation", "Portable"] },
      { id: "MI 3155", title: "EurotestXD Multifunction Tester", desc: "Full-featured installation safety tester with color touchscreen.", tags: ["Insulation", "Loop", "RCD"] },
      { id: "MI 3394", title: "CE MultiTesterXA", desc: "Machine and panel safety tester for CE compliance production lines.", tags: ["Machine safety", "Hi-pot", "PE bond"] },
      { id: "MI 2892", title: "PowerMaster Analyzer", desc: "Class A three-phase power quality analyzer.", tags: ["Class A", "3-phase", "EN 50160"] },
    ],
  },
  {
    slug: "insize",
    name: "INSIZE",
    logo: insizeLogo,
    tagline: "Value-engineered precision measurement instruments for quality inspection.",
    origin: "Suzhou, China",
    founded: "1995",
    specialty: "Precision measuring tools",
    popularIn: "QC labs, tool rooms, workshops",
    knownFor: "Broad metrology catalog at value price",
    about: [
      "INSIZE offers a broad catalog of calipers, micrometers, indicators, gauges and metrology tools that combine reliable accuracy with practical pricing.",
      "The line covers digital and Vernier calipers, outside/inside micrometers, dial and digital indicators, height gauges, bore gauges and hardness testers.",
      "UV Test Solutions supplies the INSIZE precision measurement range to manufacturing and QC teams across India.",
    ],
    categories: [
      { title: "Calipers", desc: "Digital, dial and Vernier calipers." },
      { title: "Micrometers", desc: "Outside, inside, depth digital & mechanical micrometers." },
      { title: "Indicators & Gauges", desc: "Dial indicators, digital indicators and bore gauges." },
      { title: "Height Gauges", desc: "Digital and Vernier height gauges." },
      { title: "Hardness Testers", desc: "Portable Leeb and bench hardness testers." },
    ],
    models: [
      { id: "1108-150", title: "Digital Caliper 150mm", desc: "IP54 electronic caliper with metric/inch conversion.", tags: ["150 mm", "IP54", "Digital"] },
      { id: "3109-25A", title: "Digital Outside Micrometer", desc: "0–25 mm digital micrometer with 1 μm resolution.", tags: ["0–25 mm", "1 μm", "IP65"] },
      { id: "2112-10", title: "Dial Indicator", desc: "0–10 mm dial indicator, 0.01 mm graduation.", tags: ["10 mm", "0.01 mm", "Shockproof"] },
      { id: "1150-300", title: "Digital Height Gauge", desc: "0–300 mm digital height gauge for layout and marking.", tags: ["300 mm", "Digital", "SPC output"] },
      { id: "ISH-SPHB", title: "Portable Leeb Hardness Tester", desc: "Handheld Leeb hardness tester for metals.", tags: ["Leeb", "Portable", "Multi-scale"] },
    ],
  },
  {
    slug: "siglent",
    name: "SIGLENT Technologies",
    logo: siglentLogo,
    tagline: "Modern, feature-rich benchtop test instruments at exceptional value.",
    origin: "Shenzhen, China",
    founded: "2002",
    specialty: "Oscilloscopes, AFGs, power supplies",
    popularIn: "R&D benches, education, service",
    knownFor: "Touchscreen scopes at accessible price",
    about: [
      "SIGLENT delivers modern touch-screen oscilloscopes, spectrum analyzers, arbitrary function generators and power supplies with a strong price/performance ratio.",
      "Its SDS, SDG, SPD and SSA/SVA lines are widely used in R&D benches and universities.",
      "UV Test Solutions distributes the SIGLENT catalog across India.",
    ],
    categories: [
      { title: "Oscilloscopes", desc: "SDS1000/2000/5000/6000 series digital scopes." },
      { title: "Arbitrary Function Generators", desc: "SDG1000/2000/6000 series AWG/AFGs." },
      { title: "DC Power Supplies", desc: "SPD single/multi-channel programmable PSUs." },
      { title: "Spectrum Analyzers", desc: "SSA and SVA series RF spectrum & VNA." },
      { title: "Digital Multimeters", desc: "SDM3000 series bench DMMs." },
    ],
    models: [
      { id: "SDS1104X-E", title: "4-Ch 100 MHz Oscilloscope", desc: "Super phosphor scope with serial decode and 1 GSa/s.", tags: ["100 MHz", "4 channels", "SPO"] },
      { id: "SDS2104X Plus", title: "200 MHz Touch Scope", desc: "10.1-inch capacitive touch scope with 200 MHz BW and 2 GSa/s.", tags: ["200 MHz", "Touch", "Decode"] },
      { id: "SDG2042X", title: "40 MHz Arbitrary Waveform Generator", desc: "2-channel AWG with EasyPulse and 1.2 GSa/s.", tags: ["40 MHz", "2 channel", "AWG"] },
      { id: "SPD3303X-E", title: "Programmable DC Power Supply", desc: "Triple output linear DC PSU with 4-wire sense.", tags: ["3 channel", "Programmable", "Linear"] },
      { id: "SSA3021X", title: "2.1 GHz Spectrum Analyzer", desc: "9 kHz–2.1 GHz spectrum analyzer with tracking generator option.", tags: ["2.1 GHz", "TG option", "10.1-inch LCD"] },
    ],
    products: [
      { model: "SDS2354X Plus", category: "Digital Storage Oscilloscope", description: "350 MHz, 4 Ch, 2 GSa/s, 200 Mpts, 10.1-inch touch", priceInr: 283200, image: "https://siglentna.com/wp-content/uploads/2020/01/SDS2000XPhmoecover.png" },
      { model: "SDS824X HD", category: "Digital Storage Oscilloscope", description: "200 MHz, 4 Ch, 12-bit HD", priceInr: 88500, image: "https://siglentna.com/wp-content/uploads/2024/02/SDS824X-HD.png" },
      { model: "SDS814X HD", category: "Digital Storage Oscilloscope", description: "100 MHz, 4 Ch, 12-bit HD", priceInr: 56640, image: "https://siglentna.com/wp-content/uploads/2024/02/SDS814X-HD.png" },
      { model: "SDS812X HD", category: "Digital Storage Oscilloscope", description: "100 MHz, 2 Ch, 12-bit HD", priceInr: 44840, image: "https://siglentna.com/wp-content/uploads/2024/02/SDS812X-HD.png" },
      { model: "SDS1202X-E", category: "Digital Storage Oscilloscope", description: "200 MHz, 2 Ch", priceInr: 40120, image: "https://siglentna.com/wp-content/uploads/2019/06/SDS1202X-1.jpg" },
      { model: "SDS1204X-E", category: "Digital Storage Oscilloscope", description: "200 MHz, 4 Ch", priceInr: 80240, image: "https://siglentna.com/wp-content/uploads/2019/06/SDS1202X-1.jpg" },
      { model: "SDS1104X-E", category: "Digital Storage Oscilloscope", description: "100 MHz, 4 Ch", priceInr: 54280, image: "https://siglentna.com/wp-content/uploads/2019/06/SDS1202X-1.jpg" },
      { model: "SDS1104X-U", category: "Digital Storage Oscilloscope", description: "100 MHz, 4 Ch", priceInr: 42480, image: "https://siglentna.com/wp-content/uploads/2019/06/SDS1202X-1.jpg" },
      { model: "SDS1102CML+", category: "Digital Storage Oscilloscope", description: "100 MHz, 2 Ch", priceInr: 33040, image: "https://siglentna.com/wp-content/uploads/2019/06/SDS1202X-1.jpg" },
      { model: "SDS1052DL+", category: "Digital Storage Oscilloscope", description: "50 MHz, 2 Ch", priceInr: 27730, image: "https://siglentna.com/wp-content/uploads/2019/06/SDS1202X-1.jpg" },
      { model: "SDG2042X", category: "Arbitrary Function Generator", description: "40 MHz, 2 Ch", priceInr: 56640, image: "https://siglentna.com/wp-content/uploads/2019/06/SDG2000Xa.png" },
      { model: "SDG1032X", category: "Arbitrary Function Generator", description: "30 MHz, 2 Ch", priceInr: 42480, image: "https://siglentna.com/wp-content/uploads/2017/09/713839551390.MAIN_.jpg" },
      { model: "SDG830", category: "Arbitrary Function Generator", description: "30 MHz, 1 Ch", priceInr: 28320, image: "https://siglentna.com/wp-content/uploads/2017/09/SDG800a.png" },
      { model: "SDG810", category: "Arbitrary Function Generator", description: "10 MHz, 1 Ch", priceInr: 27140, image: "https://siglentna.com/wp-content/uploads/2017/09/SDG800a.png" },
      { model: "SSG3032X", category: "Signal Generator", description: "RF Signal Generator 9 kHz–3.2 GHz", priceInr: 389400, image: "https://siglentna.com/wp-content/uploads/2019/06/SSG3000X.jpg" },
      { model: "SPS5045X", category: "DC Power Supply", description: "Triple Output 0–40 V / 30 A", priceInr: 214760, image: "https://siglentna.com/wp-content/uploads/2021/07/SPS5045X.png" },
      { model: "SPS5082X", category: "DC Power Supply", description: "Single Output 0–80 V / 30 A", priceInr: 141600, image: "https://siglentna.com/wp-content/uploads/2021/07/SPS5000.png" },
      { model: "SPS5043X", category: "DC Power Supply", description: "Single Output 0–40 V / 90 A", priceInr: 177000, image: "https://siglentna.com/wp-content/uploads/2021/07/480.png" },
      { model: "SPD3303X", category: "DC Power Supply", description: "Triple Output Programmable", priceInr: 57820, image: "https://siglentna.com/wp-content/uploads/2019/06/SPD3000X-1.jpg" },
      { model: "SPD3303X-E", category: "DC Power Supply", description: "Triple Output Programmable", priceInr: 42480, image: "https://siglentna.com/wp-content/uploads/2019/06/SPD3303X-E.jpg" },
      { model: "SPD3303C", category: "DC Power Supply", description: "Triple Output Programmable", priceInr: 27140, image: "https://siglentna.com/wp-content/uploads/2017/09/SPD3303Ca.png" },
      { model: "SPD1305X", category: "DC Power Supply", description: "Single Output 0–30 V / 5 A", priceInr: 29500, image: "https://siglentna.com/wp-content/uploads/2019/06/Front-5168.jpg" },
      { model: "SPD1168X", category: "DC Power Supply", description: "Single Output 0–16 V / 8 A", priceInr: 27140, image: "https://siglentna.com/wp-content/uploads/2019/06/Front-5168.jpg" },
      { model: "SDM4065A", category: "Bench Top Digital Multimeter", description: "6.5 Digit", priceInr: 100300, image: "https://siglentna.com/wp-content/uploads/2019/06/SDM3065X.jpg" },
      { model: "SDM4055A-SC", category: "Bench Top Digital Multimeter", description: "5.5 Digit with Scanner", priceInr: 100300, image: "https://siglentna.com/wp-content/uploads/2019/06/SDM3055a.png" },
      { model: "SDM4055A", category: "Bench Top Digital Multimeter", description: "5.5 Digit", priceInr: 80240, image: "https://siglentna.com/wp-content/uploads/2019/06/SDM3055a.png" },
      { model: "SDM3065X", category: "Bench Top Digital Multimeter", description: "6.5 Digit", priceInr: 80240, image: "https://siglentna.com/wp-content/uploads/2019/06/SDM3065X.jpg" },
      { model: "SDM3055", category: "Bench Top Digital Multimeter", description: "5.5 Digit", priceInr: 55460, image: "https://siglentna.com/wp-content/uploads/2019/06/SDM3055a.png" },
      { model: "SDM3045X", category: "Bench Top Digital Multimeter", description: "4.5 Digit", priceInr: 43660, image: "https://siglentna.com/wp-content/uploads/2019/06/SDM3045X-front.jpg" },
      { model: "SDL1030X", category: "DC Electronic Load", description: "300 W / 150 V / 30 A", priceInr: 118000, image: "https://siglentna.com/wp-content/uploads/2019/08/SDL1030X-front-WEB.png" },
      { model: "SDL1020X", category: "DC Electronic Load", description: "200 W / 150 V / 30 A", priceInr: 73160, image: "https://siglentna.com/wp-content/uploads/2019/08/SDL1020X-front.png" },
      { model: "SDL1020X-E", category: "DC Electronic Load", description: "200 W / 150 V / 30 A", priceInr: 53100, image: "https://siglentna.com/wp-content/uploads/2019/08/SDL1020X-E-WEB.png" },
      { model: "SSA3075X Plus", category: "Spectrum Analyzer", description: "9 kHz–7.5 GHz", priceInr: 743400, image: "https://siglentna.com/wp-content/uploads/2017/09/SSA3000Xa.png" },
      { model: "SSA3032X Plus", category: "Spectrum Analyzer", description: "9 kHz–3.2 GHz", priceInr: 295000, image: "https://siglentna.com/wp-content/uploads/2017/09/SSA3000Xa.png" },
    ],
  },
  {
    slug: "mitutoyo",
    name: "Mitutoyo",
    logo: mitutoyoLogo,
    tagline: "The Japanese benchmark for precision metrology — since 1934.",
    origin: "Kawasaki, Japan",
    founded: "1934",
    specialty: "Precision measurement & metrology",
    popularIn: "Automotive, aerospace, tool rooms",
    knownFor: "Reference-grade micrometers & CMMs",
    about: [
      "Mitutoyo is the world's most trusted name in dimensional metrology — micrometers, calipers, height gauges, CMMs and optical measuring systems.",
      "Its Absolute Digimatic and Digimatic Coolant Proof lines are the reference on modern shop floors.",
      "UV Test Solutions supplies genuine Mitutoyo precision instruments to Indian manufacturing, tool rooms and inspection labs.",
    ],
    categories: [
      { title: "Digimatic Calipers", desc: "Absolute Digimatic calipers with IP67 coolant-proof options." },
      { title: "Micrometers", desc: "Outside, inside, depth micrometers, mechanical and digital." },
      { title: "Indicators", desc: "Dial and Absolute Digimatic indicators." },
      { title: "Height & Bore Gauges", desc: "Digital height gauges and precision bore gauges." },
      { title: "CMMs & Form Testers", desc: "Coordinate measuring machines and roundness testers." },
    ],
    models: [
      { id: "500-196-30", title: "Absolute Digimatic Caliper 150mm", desc: "The industry-reference IP67 digital caliper.", tags: ["150 mm", "IP67", "Absolute"] },
      { id: "293-240-30", title: "Digimatic Micrometer 0-25mm", desc: "IP65 coolant-proof digital micrometer.", tags: ["0–25 mm", "IP65", "SPC"] },
      { id: "2046S", title: "Dial Indicator", desc: "0–10 mm mechanical dial indicator, 0.01 mm graduation.", tags: ["10 mm", "0.01 mm", "Shockproof"] },
      { id: "192-663-10", title: "Digimatic Height Gauge", desc: "0–300 mm Absolute digital height gauge.", tags: ["300 mm", "Absolute", "SPC"] },
      { id: "SJ-210", title: "Surftest Portable Roughness Tester", desc: "Portable surface roughness tester with color touchscreen.", tags: ["Ra/Rz", "Portable", "Touch"] },
    ],
  },
  {
    slug: "rigol",
    name: "RIGOL Technologies",
    logo: rigolLogo,
    tagline: "Innovative digital oscilloscopes and RF instruments for engineers and educators.",
    origin: "Beijing, China",
    founded: "1998",
    specialty: "Oscilloscopes, RF & DC instruments",
    popularIn: "Engineering benches, universities, service",
    knownFor: "Feature-packed scopes at strong value",
    about: [
      "RIGOL brings modern digital scopes, spectrum analyzers, waveform generators and DC loads to engineering teams and universities worldwide.",
      "The DHO, MSO, DSG, DP and DL3000 lines cover most bench T&M needs.",
      "UV Test Solutions supplies RIGOL products across India.",
    ],
    categories: [
      { title: "Oscilloscopes", desc: "DHO800/900/4000 and MSO5000/8000 mixed-signal scopes." },
      { title: "Waveform Generators", desc: "DG800/900/2000/4000/5000 arbitrary function generators." },
      { title: "Spectrum Analyzers", desc: "DSA700/800 and RSA5000 real-time analyzers." },
      { title: "DC Power Supplies", desc: "DP700/800/900 programmable linear DC PSUs." },
      { title: "DC Electronic Loads", desc: "DL3000 series DC electronic loads." },
    ],
    products: [
      {
        model: "DHO814",
        name: "DHO814 12-bit Digital Oscilloscope",
        category: "DHO800 Series Oscilloscopes",
        description: "100 MHz bandwidth, 1.25 GSa/s sample rate and four analog channels. Includes a 12-bit high-resolution display and three-year warranty.",
        priceInr: 66740,
        mrpInr: 71508,
        image: "https://www.salicontech.co.in/wp-content/uploads/2023/09/DHO814-500x500-1.jpg",
      },
      {
        model: "DHO812",
        name: "DHO812 12-bit Digital Oscilloscope",
        category: "DHO800 Series Oscilloscopes",
        description: "100 MHz bandwidth, 1.25 GSa/s sample rate and two analog channels. Includes a 12-bit high-resolution display and three-year warranty.",
        priceInr: 54350,
        mrpInr: 58233,
        image: "https://www.salicontech.co.in/wp-content/uploads/2023/09/DHO812-500x500-1.jpg",
      },
      {
        model: "DHO804",
        name: "DHO804 12-bit Digital Oscilloscope",
        category: "DHO800 Series Oscilloscopes",
        description: "70 MHz bandwidth, 1.25 GSa/s sample rate and four analog channels. Includes a 12-bit high-resolution display and three-year warranty.",
        priceInr: 54350,
        mrpInr: 58233,
        image: "https://www.salicontech.co.in/wp-content/uploads/2023/09/DHO804-500x500-1.jpg",
      },
      {
        model: "DHO802",
        name: "DHO802 12-bit Digital Oscilloscope",
        category: "DHO800 Series Oscilloscopes",
        description: "70 MHz bandwidth, 1.25 GSa/s sample rate and two analog channels. Includes a 12-bit high-resolution display and three-year warranty.",
        priceInr: 46916,
        mrpInr: 50268,
        image: "https://www.salicontech.co.in/wp-content/uploads/2023/09/DHO802-500x500-1.jpg",
      },
    ],
  },
  {
    slug: "uni-t",
    name: "UNI-T",
    logo: unitLogo,
    tagline: "Handheld test tools and benchtop instruments for field and lab use.",
    origin: "Dongguan, China",
    founded: "1988",
    specialty: "Multimeters, clamp meters, oscilloscopes",
    popularIn: "Field electricians, service, education",
    knownFor: "Reliable value handheld T&M",
    about: [
      "UNI-T offers a full range of handheld digital multimeters, clamp meters, insulation testers and entry-level oscilloscopes trusted by field electricians and technicians.",
      "The UT series spans pocket meters to industrial True-RMS clamps and thermal cameras.",
      "UV Test Solutions supplies the UNI-T UT series across India.",
    ],
    categories: [
      { title: "Digital Multimeters", desc: "UT61E+, UT139, UT181A general-purpose DMMs." },
      { title: "Clamp Meters", desc: "AC/DC clamp meters up to 1000 A." },
      { title: "Insulation Testers", desc: "UT501/UT505 series insulation resistance testers." },
      { title: "Thermal Cameras", desc: "UTi series compact thermal imagers." },
      { title: "Oscilloscopes", desc: "UPO/UTD series digital storage oscilloscopes." },
    ],
    models: [
      { id: "UT61E+", title: "22000-count True-RMS DMM", desc: "High-resolution handheld multimeter with USB logging.", tags: ["22000 count", "True RMS", "USB"] },
      { id: "UT210E", title: "Mini AC/DC Clamp Meter", desc: "Pocket True-RMS clamp meter with NCV.", tags: ["AC/DC", "True RMS", "Pocket"] },
      { id: "UT501B", title: "Insulation Tester", desc: "Handheld 1 kV insulation resistance tester.", tags: ["1 kV", "Insulation", "Continuity"] },
      { id: "UTi260B", title: "Pocket Thermal Camera", desc: "Compact 256×192 thermal imager for electrical inspection.", tags: ["256×192", "Pocket", "USB-C"] },
      { id: "UPO1102CS", title: "100 MHz Digital Oscilloscope", desc: "2-channel 1 GSa/s DSO with 8-inch display.", tags: ["100 MHz", "1 GSa/s", "8-inch LCD"] },
    ],
    products: [
      { model: 'UTD2102CEX+', category: "Oscilloscopes", description: 'Digital Storage Oscilloscope - 100 MHz, 2 Channel', priceInr: 21609, image: 'https://images.toolworld.in/product/1642706455.png' },
      { model: 'UTD2202CEX+', category: "Oscilloscopes", description: 'Digital Storage Oscilloscope - 200 MHz, 2 Channel', priceInr: 30297, image: 'https://images.toolworld.in/product/1641670560.jpg' },
      { model: 'UPO1054', category: "Oscilloscopes", description: 'Digital Oscilloscope - 50 MHz, 4 Channel', priceInr: 25419, image: 'https://images.toolworld.in/product/1695807834.jpg' },
      { model: 'UPO1082HD', category: "Oscilloscopes", description: 'High-resolution Oscilloscope - 80 MHz, 2 Channel, 12-bit', priceInr: 33894, image: 'https://images.toolworld.in/product/1757322296.jpg' },
      { model: 'UPO1084HD', category: "Oscilloscopes", description: 'High-resolution Oscilloscope - 80 MHz, 4 Channel, 12-bit', priceInr: 49148, image: 'https://images.toolworld.in/product/1757322598.jpg' },
      { model: 'UPO1104', category: "Oscilloscopes", description: 'Digital Oscilloscope - 100 MHz, 4 Channel', priceInr: 55508, image: 'https://images.toolworld.in/product/1695807351.jpg' },
      { model: 'UPO1152HD', category: "Oscilloscopes", description: 'High-resolution Oscilloscope - 150 MHz, 2 Channel, 12-bit', priceInr: 49576, image: 'https://images.toolworld.in/product/1757321648.jpg' },
      { model: 'UPO1154HD', category: "Oscilloscopes", description: 'High-resolution Oscilloscope - 150 MHz, 4 Channel, 12-bit', priceInr: 61822, image: 'https://images.toolworld.in/product/1757321067.jpg' },
      { model: 'UPO1202', category: "Oscilloscopes", description: 'Digital Phosphor Oscilloscope - 200 MHz, 2 Channel', priceInr: 38136, image: 'https://images.toolworld.in/product/1753087319.jpg' },
      { model: 'UPO1204', category: "Oscilloscopes", description: 'Digital Oscilloscope - 200 MHz, 4 Channel', priceInr: 71610, image: 'https://images.toolworld.in/product/1695807608.jpg' },
      { model: 'UPO2104', category: "Oscilloscopes", description: 'Digital Phosphor Oscilloscope - 100 MHz, 4 Channel', priceInr: 91822, image: 'https://images.toolworld.in/product/1759647337.png' },
      { model: 'MSO1154HD-S', category: "Oscilloscopes", description: 'Mixed Signal Oscilloscope - 150 MHz, 4 Channel, 12-bit, built-in AWG', priceInr: 84703, image: 'https://images.toolworld.in/product/1781079804.webp' },
      { model: 'UPO3352E', category: "Oscilloscopes", description: 'Digital Oscilloscope - 350 MHz, 2 Channel', priceInr: 129110, image: 'https://images.toolworld.in/product/1746090904.jpg' },
      { model: 'UPO3354E', category: "Oscilloscopes", description: 'Digital Oscilloscope - 350 MHz, 4 Channel', priceInr: 163136, image: 'https://images.toolworld.in/product/1708605052.jpg' },
    ],
  },
  {
    slug: "owon",
    name: "OWON",
    logo: owonLogo,
    tagline: "Digital oscilloscopes, handheld scopes and portable test tools.",
    origin: "Fujian, China",
    founded: "2000",
    specialty: "Oscilloscopes and portable test",
    popularIn: "Field service, education, R&D",
    knownFor: "Portable & handheld oscilloscopes",
    about: [
      "OWON specializes in portable and benchtop digital oscilloscopes plus arbitrary waveform generators and handheld multimeters.",
      "Its HDS handheld scopes and XDS/SDS bench scopes are popular for field diagnostics and lab benches.",
      "UV Test Solutions distributes OWON scopes and portable T&M instruments across India.",
    ],
    categories: [
      { title: "Handheld Oscilloscopes", desc: "HDS series 3-in-1 handheld scope/DMM/AWG." },
      { title: "Bench Oscilloscopes", desc: "XDS/SDS/SDS-E digital storage scopes." },
      { title: "Arbitrary Waveform Generators", desc: "AG series AWGs up to 60 MHz." },
      { title: "Digital Multimeters", desc: "OW/XDM series bench and handheld DMMs." },
      { title: "DC Power Supplies", desc: "ODP/SPE programmable DC PSUs." },
    ],
    models: [
      { id: "HDS242", title: "40 MHz Handheld Scope", desc: "Rugged 3-in-1 handheld oscilloscope, DMM and AWG.", tags: ["40 MHz", "3-in-1", "Handheld"] },
      { id: "SDS1102", title: "100 MHz Digital Storage Scope", desc: "Compact 2-channel bench scope with 8-inch display.", tags: ["100 MHz", "1 GSa/s", "8-inch LCD"] },
      { id: "XDS3202E", title: "200 MHz 12-bit Scope", desc: "12-bit vertical resolution bench scope with deep memory.", tags: ["200 MHz", "12-bit", "40 Mpts"] },
      { id: "AG1022", title: "25 MHz Arbitrary Waveform Generator", desc: "2-channel AWG with USB and Ethernet.", tags: ["25 MHz", "2 channel", "125 MSa/s"] },
      { id: "ODP3122", title: "Programmable DC PSU", desc: "2-channel programmable DC power supply.", tags: ["2 channel", "Programmable", "USB"] },
    ],
  },
  {
    slug: "hantek",
    name: "Hantek",
    logo: hantekLogo,
    tagline: "Affordable digital oscilloscopes, USB scopes and automotive diagnostic tools.",
    origin: "Qingdao, China",
    founded: "2005",
    specialty: "Digital & USB oscilloscopes, auto diagnostics",
    popularIn: "Hobby, education, automotive workshops",
    knownFor: "Automotive & USB oscilloscopes",
    about: [
      "Hantek is known for value-priced desktop and USB oscilloscopes, arbitrary function generators, DC loads and automotive diagnostic scopes.",
      "The DSO2000/5000, iDSO, and automotive kits are widely used by workshops and hobbyists.",
      "UV Test Solutions supplies Hantek scopes, AFGs and automotive test kits across India.",
    ],
    categories: [
      { title: "Bench Oscilloscopes", desc: "DSO2000/5000 series desktop scopes." },
      { title: "USB Oscilloscopes", desc: "PC-based USB oscilloscopes." },
      { title: "Automotive Diagnostic Scopes", desc: "Automotive scope kits with vehicle probes." },
      { title: "Function Generators", desc: "HDG and DDS arbitrary function generators." },
      { title: "DC Electronic Loads", desc: "HDL series programmable DC loads." },
    ],
    models: [
      { id: "DSO2C10", title: "100 MHz 2-Ch Bench Scope", desc: "Entry 100 MHz scope with 1 GSa/s and 7-inch display.", tags: ["100 MHz", "1 GSa/s", "7-inch LCD"] },
      { id: "DSO5102P", title: "100 MHz Digital Storage Scope", desc: "Popular 2-channel bench scope with 40K memory.", tags: ["100 MHz", "1 GSa/s", "USB"] },
      { id: "6022BE", title: "USB PC Oscilloscope", desc: "2-channel 20 MHz USB scope for PC-based testing.", tags: ["USB", "20 MHz", "PC"] },
      { id: "1008C", title: "Automotive Diagnostic Scope Kit", desc: "8-channel USB automotive oscilloscope with vehicle probes.", tags: ["8 channel", "USB", "Automotive"] },
      { id: "HDG2002B", title: "Arbitrary Waveform Generator", desc: "5 MHz 2-channel AWG.", tags: ["5 MHz", "2 channel", "USB"] },
    ],
  },
  {
    slug: "hakko",
    name: "HAKKO",
    logo: hakkoLogo,
    tagline: "Japanese soldering excellence — trusted stations, tweezers and desoldering tools.",
    origin: "Osaka, Japan",
    founded: "1954",
    specialty: "Soldering & desoldering equipment",
    popularIn: "EMS lines, repair benches, R&D labs",
    knownFor: "FX-888D & professional rework",
    about: [
      "HAKKO manufactures precision soldering stations, desoldering tools, hot-air rework and fume extractors used worldwide in EMS lines and repair benches.",
      "The FX-888D, FX-951 and FR series are staples of professional electronics workspaces.",
      "UV Test Solutions supplies the HAKKO catalog and consumables across India.",
    ],
    categories: [
      { title: "Soldering Stations", desc: "FX-888D, FX-951, FX-100 professional stations." },
      { title: "Desoldering Tools", desc: "FR-301, FR-410 desoldering guns and stations." },
      { title: "Hot-Air Rework", desc: "FR-810B, FM-206 SMD rework systems." },
      { title: "Fume Extractors", desc: "FA-430 bench fume extraction." },
      { title: "Soldering Tips", desc: "Genuine T18, T15, T12 tip cartridges." },
    ],
    models: [
      { id: "FX-888D", title: "70W Digital Soldering Station", desc: "The iconic blue/yellow HAKKO station used worldwide.", tags: ["70 W", "Digital", "ESD safe"] },
      { id: "FX-951", title: "75W Composite Tip Station", desc: "Fast-recovery composite-tip soldering station for production.", tags: ["75 W", "Composite tip", "ESD"] },
      { id: "FR-301", title: "Desoldering Gun", desc: "Handheld desoldering gun with built-in vacuum pump.", tags: ["Portable", "Vacuum", "Ceramic heater"] },
      { id: "FR-810B", title: "SMD Rework Station", desc: "Digital SMD rework station for BGA and QFP components.", tags: ["Hot air", "SMD rework", "Programmable"] },
      { id: "FA-430", title: "Bench Fume Extractor", desc: "Compact solder-fume extractor for a single operator.", tags: ["HEPA", "Quiet", "Bench"] },
    ],
  },
  {
    slug: "itech",
    name: "ITECH Electronics",
    logo: itechLogo,
    tagline: "Programmable power supplies, DC electronic loads and regenerative sources.",
    origin: "Nanjing, China",
    founded: "1988",
    specialty: "Programmable DC power & electronic loads",
    popularIn: "EV & battery test, power electronics, R&D",
    knownFor: "Regenerative bidirectional DC sources",
    about: [
      "ITECH designs high-power programmable DC power supplies, electronic loads and bidirectional / regenerative sources used in EV, battery and power electronics test.",
      "The IT6000, IT8500, IT8512BG+ and IT6000C regenerative family cover benchtop to rack-scale test.",
      "UV Test Solutions is a partner for ITECH programmable power and electronic loads in India.",
    ],
    categories: [
      { title: "Programmable DC Power Supplies", desc: "IT6000, IT-M and IT7900 series high-power DC sources." },
      { title: "DC Electronic Loads", desc: "IT8500+, IT8800 and IT8900 series DC loads." },
      { title: "Regenerative Bidirectional Sources", desc: "IT6000C bidirectional programmable DC power." },
      { title: "AC Power Sources", desc: "IT7300 and IT7600 AC/DC programmable sources." },
      { title: "Battery Test Systems", desc: "Battery pack test channels for EV & storage." },
    ],
    models: [
      { id: "IT6512A", title: "800W Programmable DC PSU", desc: "80 V / 30 A programmable DC power supply with front-panel graphs.", tags: ["800 W", "80 V", "Programmable"] },
      { id: "IT6000C", title: "Regenerative Bidirectional DC PSU", desc: "High-power regenerative source-load ideal for battery and EV test.", tags: ["Regenerative", "Bidirectional", "Up to 1152 kW"] },
      { id: "IT8512BG+", title: "600W Battery-Test DC Load", desc: "150 V / 30 A DC electronic load with battery-test firmware.", tags: ["600 W", "Battery test", "CC/CV/CR/CP"] },
      { id: "IT8811", title: "150W DC Electronic Load", desc: "Compact bench DC load for R&D and QC benches.", tags: ["150 W", "120 V", "30 A"] },
      { id: "IT7326G", title: "3-Phase AC Power Source", desc: "6 kVA programmable AC source with power analysis.", tags: ["6 kVA", "3-phase", "AC/DC"] },
    ],
  },
  {
    slug: "gwinstek",
    name: "GW Instek",
    logo: gwinstekLogo,
    tagline: "Complete test & measurement portfolio from a Taiwanese specialist.",
    origin: "New Taipei, Taiwan",
    founded: "1975",
    specialty: "Oscilloscopes, power supplies, safety testers",
    popularIn: "Education, manufacturing, service",
    knownFor: "Value electrical safety testers & PSUs",
    about: [
      "GW Instek offers a broad, well-engineered range of oscilloscopes, DC power supplies, electrical safety testers, DMMs and function generators.",
      "The GDS, GPP, GPT and MDO product families cover most bench and production requirements.",
      "UV Test Solutions supplies GW Instek products across India.",
    ],
    categories: [
      { title: "Oscilloscopes", desc: "GDS-1000/2000 and MDO-2000 mixed-domain scopes." },
      { title: "DC Power Supplies", desc: "GPP, GPS, PSW series programmable DC PSUs." },
      { title: "Electrical Safety Testers", desc: "GPT-9000/9800 hipot & safety analyzers." },
      { title: "Digital Multimeters", desc: "GDM series bench DMMs." },
      { title: "Function Generators", desc: "AFG/MFG series arbitrary/function generators." },
    ],
    models: [
      { id: "GDS-1102B", title: "100 MHz Digital Oscilloscope", desc: "2-channel 1 GSa/s bench scope with 7-inch WVGA display.", tags: ["100 MHz", "1 GSa/s", "7-inch LCD"] },
      { id: "MDO-2202EX", title: "200 MHz Mixed Domain Scope", desc: "MDO with integrated spectrum analyzer, AWG and DMM.", tags: ["200 MHz", "MDO", "AWG+DMM"] },
      { id: "GPP-4323", title: "4-Channel Programmable DC PSU", desc: "195 W 4-channel linear programmable supply.", tags: ["4 channel", "Programmable", "Linear"] },
      { id: "GPT-9803", title: "Electrical Safety Analyzer", desc: "5 kVAC / 6 kVDC hipot with IR and GB tests.", tags: ["5 kVAC hipot", "IR", "Ground bond"] },
      { id: "GDM-8341", title: "Dual-Measurement Bench DMM", desc: "Dual-display 50k-count bench multimeter.", tags: ["Dual display", "50k count", "USB"] },
    ],
  },
  {
    slug: "testo",
    name: "Testo",
    logo: testoLogo,
    tagline: "German precision for portable measurement in HVAC, refrigeration and industry.",
    origin: "Titisee-Neustadt, Germany",
    founded: "1957",
    specialty: "HVAC, thermal, refrigeration test",
    popularIn: "HVAC contractors, refrigeration, food safety",
    knownFor: "Portable HVAC & thermal instruments",
    about: [
      "Testo is a global leader in portable measurement — flue gas analyzers, thermal imagers, refrigeration manifolds, IAQ and food safety instruments.",
      "The Smart Probes, testo 550s and testo 883 are widely used by service engineers.",
      "UV Test Solutions supplies Testo instruments across India.",
    ],
    categories: [
      { title: "Thermal Imagers", desc: "testo 865/868/883/890 IR cameras." },
      { title: "Refrigeration Manifolds", desc: "testo 550s and 557s digital manifolds." },
      { title: "IAQ Instruments", desc: "Air quality, CO₂, and thermal comfort meters." },
      { title: "Flue Gas Analyzers", desc: "testo 300 and 340 combustion analyzers." },
      { title: "Food Safety", desc: "Core temperature probes and hygiene testers." },
    ],
    models: [
      { id: "testo 883", title: "Thermal Imager", desc: "320×240 IR camera with manual focus and app connectivity.", tags: ["320×240", "Manual focus", "App"] },
      { id: "testo 550s", title: "Digital Manifold", desc: "Smart refrigeration manifold with app-based data logging.", tags: ["3-way valve", "Bluetooth", "App"] },
      { id: "testo 300", title: "Flue Gas Analyzer", desc: "Color-touch combustion analyzer for HVAC & boilers.", tags: ["O₂/CO/NO", "Touch", "Wireless"] },
      { id: "testo 440", title: "IAQ / Air Velocity Meter", desc: "Modular IAQ meter with dedicated probes.", tags: ["IAQ", "Air velocity", "Bluetooth probes"] },
      { id: "testo 104", title: "Waterproof Food Thermometer", desc: "IP65 folding food-safety thermometer.", tags: ["IP65", "-50 to +250 °C", "Folding"] },
    ],
  },
  {
    slug: "htc",
    name: "HTC Instruments",
    logo: htcLogo,
    tagline: "Trusted Indian brand for affordable digital test & measurement.",
    origin: "India",
    founded: "1985",
    specialty: "DMMs, clamps, environment meters",
    popularIn: "Maintenance, service, education",
    knownFor: "Value handheld T&M in India",
    about: [
      "HTC Instruments is a widely used Indian brand for handheld multimeters, clamp meters, tachometers, lux meters and process calibrators.",
      "The catalog is designed for practical maintenance and service work at accessible price points.",
      "UV Test Solutions stocks the HTC range for teams across India.",
    ],
    categories: [
      { title: "Digital Multimeters", desc: "DM-86, DM-97 handheld DMMs." },
      { title: "Clamp Meters", desc: "AC/DC clamp meters up to 1000 A." },
      { title: "Environment Meters", desc: "Lux, sound, anemometer, humidity meters." },
      { title: "Tachometers", desc: "Contact & non-contact digital tachometers." },
      { title: "Process Calibrators", desc: "Loop, thermocouple and mA calibrators." },
    ],
    models: [
      { id: "DM-86", title: "3½ Digit Digital Multimeter", desc: "Popular handheld DMM for basic electrical testing.", tags: ["3½ digit", "AC/DC", "Handheld"] },
      { id: "CM-2030", title: "AC/DC Clamp Meter", desc: "1000 A True-RMS clamp for electrical maintenance.", tags: ["1000 A", "True RMS", "AC/DC"] },
      { id: "LX-103", title: "Digital Lux Meter", desc: "Handheld lux meter for lighting audits.", tags: ["Lux/FC", "Handheld", "Data hold"] },
      { id: "DT-2234", title: "Non-Contact Tachometer", desc: "Digital photo tachometer, 2.5 to 99,999 RPM.", tags: ["Non-contact", "99,999 RPM", "Memory"] },
      { id: "SL-1350", title: "Digital Sound Level Meter", desc: "Handheld SPL meter for noise surveys.", tags: ["A/C weighting", "30–130 dB", "Handheld"] },
    ],
  },
  {
    slug: "rishabh",
    name: "Rishabh Instruments",
    logo: rishabhLogo,
    tagline: "Indian manufacturer of electrical measurement and power quality instruments.",
    origin: "Nashik, India",
    founded: "1982",
    specialty: "Panel meters, power quality analyzers",
    popularIn: "Panel builders, utilities, industrial plants",
    knownFor: "Multifunction panel meters",
    about: [
      "Rishabh Instruments designs and manufactures analog & digital panel meters, multifunction meters, power quality analyzers and portable test equipment in India.",
      "The Rish Multi, Rish LM and Rish Insu ranges are standard on Indian panels.",
      "UV Test Solutions distributes Rishabh's DMMs, clamps and panel meters across India.",
    ],
    categories: [
      { title: "Multifunction Meters", desc: "Rish Multi series panel-mount energy meters." },
      { title: "Panel Meters", desc: "Digital and analog voltmeters/ammeters." },
      { title: "Power Quality Analyzers", desc: "Portable 3-phase PQ analyzers." },
      { title: "Insulation Testers", desc: "Rish Insu handheld insulation testers." },
      { title: "Clamp Meters", desc: "Handheld AC/DC clamp meters." },
    ],
    models: [
      { id: "Rish Multi 18", title: "Multifunction Panel Meter", desc: "Class 0.5s 3-phase multifunction meter with Modbus.", tags: ["Class 0.5s", "Modbus", "3-phase"] },
      { id: "Rish LM 1360", title: "Portable Power & Harmonics Analyzer", desc: "3-phase logging power quality analyzer.", tags: ["3-phase", "Harmonics", "Logging"] },
      { id: "Rish Insu 10", title: "Insulation Tester", desc: "1 kV handheld insulation resistance tester.", tags: ["1 kV", "Insulation", "Continuity"] },
      { id: "Rish Multi SFM", title: "Compact MFM", desc: "Compact multifunction meter for LT panels.", tags: ["LT panel", "Modbus", "Backlit"] },
      { id: "Rish 3440", title: "3½ Digit Handheld DMM", desc: "Handheld multimeter for field use.", tags: ["3½ digit", "AC/DC", "Handheld"] },
    ],
  },
  {
    slug: "bakon",
    name: "BAKON",
    logo: bakonLogo,
    tagline: "Professional lead-free soldering, desoldering and rework systems.",
    origin: "China",
    founded: "1993",
    specialty: "Soldering stations & rework",
    popularIn: "EMS lines, PCB rework, education",
    knownFor: "Value lead-free soldering & robots",
    about: [
      "BAKON specializes in lead-free soldering stations, automatic soldering robots, desoldering guns, hot-air rework and fume extractors for EMS lines.",
      "Its BK series stations and desktop robots are used in electronics assembly across Asia.",
      "UV Test Solutions supplies BAKON soldering and rework equipment across India.",
    ],
    categories: [
      { title: "Soldering Stations", desc: "BK series lead-free digital soldering stations." },
      { title: "Desoldering Tools", desc: "Desoldering guns with vacuum pumps." },
      { title: "Hot-Air Rework", desc: "SMD hot-air rework and preheaters." },
      { title: "Fume Extractors", desc: "Bench and multi-arm fume extractors." },
      { title: "Soldering Robots", desc: "Desktop automatic soldering robots." },
    ],
    models: [
      { id: "BK3000A+", title: "90W Lead-Free Soldering Station", desc: "High-power digital soldering station with quick tip heat-up.", tags: ["90 W", "Lead free", "Digital"] },
      { id: "BK881", title: "SMD Hot Air Rework Station", desc: "Digital SMD hot-air rework station for repair benches.", tags: ["Hot air", "SMD", "Digital"] },
      { id: "BK5000", title: "Automatic Soldering Robot", desc: "Desktop XYZ soldering robot for production lines.", tags: ["XYZ", "Automation", "Programmable"] },
      { id: "BK5100", title: "Bench Fume Extractor", desc: "Single-station bench fume extractor.", tags: ["HEPA", "Bench", "Quiet"] },
      { id: "BK939D+", title: "Compact 75W Soldering Station", desc: "Entry lead-free ESD-safe soldering station.", tags: ["75 W", "ESD", "Compact"] },
    ],
  },
  {
    slug: "scientech",
    name: "Scientech Technologies",
    logo: scientechLogo,
    tagline: "Indian manufacturer of T&M instruments and technical education platforms.",
    origin: "Indore, India",
    founded: "1972",
    specialty: "Test instruments & tech education",
    popularIn: "Engineering colleges, R&D, service",
    knownFor: "Made-in-India T&M and Techbooks",
    about: [
      "Scientech makes function generators, DMMs, DC power supplies, LCR meters, spectrum analyzers and a wide range of engineering education kits.",
      "The Techbook series is used across Indian engineering colleges.",
      "UV Test Solutions distributes Scientech's test instruments across India.",
    ],
    categories: [
      { title: "Function Generators", desc: "Analog and DDS function generators." },
      { title: "DC Power Supplies", desc: "Single and dual-output bench DC PSUs." },
      { title: "Digital Multimeters", desc: "Bench and handheld DMMs." },
      { title: "LCR Meters", desc: "Bench LCR meters for component test." },
      { title: "Education Techbooks", desc: "Hands-on engineering lab platforms." },
    ],
    models: [
      { id: "Scientech 4061", title: "2 MHz Function Generator", desc: "Analog function generator with sweep and TTL out.", tags: ["2 MHz", "Sweep", "TTL"] },
      { id: "Scientech 4074", title: "10 MHz DDS Function Generator", desc: "Digital DDS function/arbitrary generator.", tags: ["10 MHz", "DDS", "Arbitrary"] },
      { id: "Scientech 4033", title: "Bench Digital Multimeter", desc: "3½/4½ digit bench DMM.", tags: ["Bench DMM", "AC/DC", "Auto range"] },
      { id: "Scientech 4076", title: "Dual DC Power Supply", desc: "Dual-output linear DC power supply.", tags: ["Dual output", "Linear", "Tracking"] },
      { id: "ST4080", title: "Digital LCR Meter", desc: "Bench LCR meter for R/L/C measurement.", tags: ["LCR", "Bench", "Test frequencies"] },
    ],
  },
  {
    slug: "joma",
    name: "JOMA EV",
    logo: jomaLogo,
    tagline: "Thane-based specialist in programmable power supplies and electronic loads.",
    origin: "Thane, Maharashtra, India",
    founded: "—",
    specialty: "Power supplies & electronic loads",
    popularIn: "EV, battery, power electronics R&D",
    knownFor: "Programmable DC power supplies and DC electronic loads",
    about: [
      "JOMA EV is a Thane, Maharashtra based Indian manufacturer specialising in programmable DC power supplies and DC electronic loads.",
      "The product range supports EV, battery, charger and power-electronics test applications with bench and rack-mount platforms.",
      "UV Test Solutions supplies the JOMA EV range across India with application and after-sales support.",
    ],
    categories: [
      { title: "Programmable DC Power Supplies", desc: "Bench and rack DC sources for EV, battery and lab use." },
      { title: "DC Electronic Loads", desc: "Programmable loads for battery, charger and PSU testing." },
      { title: "High-Power Systems", desc: "Rack-mount high-current DC supplies and loads." },
      { title: "Battery Test Solutions", desc: "Source-and-sink systems for battery pack and cell testing." },
      { title: "EV Charger Test Setups", desc: "DC power solutions for EV charger validation." },
    ],
    models: [
      { id: "JOMA PSU", title: "Programmable DC Power Supply", desc: "Bench programmable DC source for lab and production.", tags: ["Programmable", "DC", "Bench"] },
      { id: "JOMA LOAD", title: "DC Electronic Load", desc: "Programmable DC load for battery and PSU testing.", tags: ["DC Load", "Programmable", "Battery"] },
      { id: "JOMA HPSU", title: "High-Power DC Supply", desc: "Rack-mount high-current DC power supply.", tags: ["High Power", "Rack", "DC"] },
      { id: "JOMA BTS", title: "Battery Test System", desc: "Source-sink system for battery pack characterisation.", tags: ["Battery", "Source-Sink", "EV"] },
      { id: "JOMA EVT", title: "EV Charger Test Supply", desc: "DC supply configured for EV charger validation.", tags: ["EV", "Charger", "DC"] },
    ],
  },
  {
    slug: "embuilt",
    name: "EMBUILT Technologies",
    logo: embuiltLogo,
    tagline: "Jaipur-based manufacturer of driver testing machines and specialised test systems.",
    origin: "Jaipur, Rajasthan, India",
    founded: "—",
    specialty: "Driver testing machines",
    popularIn: "Motor drives, industrial automation, R&D",
    knownFor: "Made-in-India driver testing machines",
    about: [
      "EMBUILT Technologies is a Jaipur, Rajasthan based Indian firm specialising in the manufacture of driver testing machines.",
      "The company designs and builds test systems used to validate motor drivers, controllers and related power-electronics assemblies.",
      "UV Test Solutions supplies the EMBUILT Technologies range across India with application and after-sales support.",
    ],
    categories: [
      { title: "Driver Testing Machines", desc: "Dedicated test benches for motor and gate drivers." },
      { title: "Motor Driver Test Systems", desc: "End-of-line and R&D test rigs for driver boards." },
      { title: "Custom Test Rigs", desc: "Application-specific test setups built to spec." },
      { title: "Production Test Setups", desc: "Automated setups for production-line validation." },
      { title: "R&D Test Solutions", desc: "Configurable test platforms for design labs." },
    ],
    models: [
      { id: "EMB-DTM", title: "Driver Testing Machine", desc: "Standard driver testing machine for motor and gate driver validation.", tags: ["Driver Test", "Made in India", "Bench"] },
      { id: "EMB-MDT", title: "Motor Driver Test System", desc: "Configurable test system for motor driver boards.", tags: ["Motor Driver", "Test System", "Configurable"] },
      { id: "EMB-EOL", title: "End-of-Line Test Rig", desc: "Production-line driver validation rig.", tags: ["EOL", "Production", "Automated"] },
      { id: "EMB-CUST", title: "Custom Test Rig", desc: "Application-specific driver test setup.", tags: ["Custom", "Turnkey", "Application"] },
      { id: "EMB-RND", title: "R&D Driver Test Platform", desc: "Flexible platform for driver R&D labs.", tags: ["R&D", "Flexible", "Lab"] },
    ],
  },
  {
    slug: "rion",
    name: "RION",
    logo: rionLogo,
    tagline: "Japanese specialists in sound level meters and vibration measurement.",
    origin: "Kokubunji, Japan",
    founded: "1944",
    specialty: "Sound & vibration measurement",
    popularIn: "Environmental, industrial, occupational health",
    knownFor: "Class 1 sound & vibration meters",
    about: [
      "RION is a globally trusted Japanese manufacturer of Class 1 sound level meters, vibration meters and environmental noise monitoring instruments.",
      "The NL, VM and NA series are widely used for regulatory noise and vibration monitoring.",
      "UV Test Solutions supplies the RION range across India.",
    ],
    categories: [
      { title: "Sound Level Meters", desc: "NL-42/52/62 Class 1 and Class 2 SLMs." },
      { title: "Vibration Meters", desc: "VM series handheld vibration meters." },
      { title: "Human Vibration Meters", desc: "Whole-body and hand-arm vibration meters." },
      { title: "Environmental Noise Monitors", desc: "NA and NL outdoor noise monitors." },
      { title: "Analyzers", desc: "1/1 and 1/3 octave analyzers." },
    ],
    models: [
      { id: "NL-42", title: "Class 2 Sound Level Meter", desc: "Compact Class 2 SLM for occupational noise.", tags: ["Class 2", "Handheld", "Data logging"] },
      { id: "NL-52", title: "Class 1 Sound Level Meter", desc: "Precision Class 1 SLM for regulatory noise measurement.", tags: ["Class 1", "Octave option", "SD card"] },
      { id: "NA-28", title: "1/1 & 1/3 Octave Analyzer", desc: "Precision sound analyzer for building acoustics.", tags: ["1/1 & 1/3 octave", "Class 1", "FFT option"] },
      { id: "VM-63C", title: "Handheld Vibration Meter", desc: "Handheld vibration meter for machine monitoring.", tags: ["Handheld", "Accel/Vel/Disp", "Machine"] },
      { id: "DA-21", title: "4-Channel Data Recorder", desc: "Portable multichannel data recorder for sound and vibration.", tags: ["4 channel", "Portable", "SD"] },
    ],
  },
  {
    slug: "vaisala",
    name: "Vaisala",
    logo: vaisalaLogo,
    tagline: "Finnish measurement leader for weather, humidity and industrial environments.",
    origin: "Vantaa, Finland",
    founded: "1936",
    specialty: "Humidity, temperature, environmental",
    popularIn: "Life sciences, meteorology, industry",
    knownFor: "Reference humidity & weather sensors",
    about: [
      "Vaisala provides world-reference instruments for humidity, temperature, dew point, CO₂ and weather measurement used in life sciences, industry and meteorology.",
      "The HMP, DMP, GMP and weather product families are the reference in their categories.",
      "UV Test Solutions supplies Vaisala measurement products in India.",
    ],
    categories: [
      { title: "Humidity & Temperature", desc: "HMP series industrial humidity/temperature probes." },
      { title: "Dew Point", desc: "DMP series dew-point transmitters." },
      { title: "CO₂ Measurement", desc: "GMP series CO₂ probes and transmitters." },
      { title: "Weather Instruments", desc: "WXT series compact weather stations." },
      { title: "Data Loggers", desc: "viewLinc-enabled data loggers for GxP monitoring." },
    ],
    models: [
      { id: "HMP60", title: "Humidity & Temperature Probe", desc: "Interchangeable HUMICAP humidity probe for industry.", tags: ["RH/T", "Interchangeable", "Digital"] },
      { id: "HMP110", title: "Precision Humidity Probe", desc: "High-accuracy humidity and temperature probe.", tags: ["±1.5% RH", "Compact", "Digital"] },
      { id: "DMP74", title: "Dew Point Transmitter", desc: "Industrial dew-point transmitter for compressed air & gases.", tags: ["Dew point", "Industrial", "Digital"] },
      { id: "GMP252", title: "CO₂ Probe", desc: "CARBOCAP CO₂ probe for demanding environments.", tags: ["CO₂", "CARBOCAP", "Industrial"] },
      { id: "WXT536", title: "Compact Weather Transmitter", desc: "All-in-one weather transmitter for six parameters.", tags: ["6-in-1", "Compact", "Weather"] },
    ],
  },
  {
    slug: "yokogawa",
    name: "Yokogawa",
    logo: yokogawaLogo,
    tagline: "Japanese precision in measurement, control and industrial automation since 1915.",
    origin: "Musashino, Tokyo, Japan",
    founded: "1915",
    specialty: "Power analyzers, oscilloscopes, recorders & calibrators",
    parent: "Yokogawa Electric Corporation",
    popularIn: "EV & power electronics, energy, process industries",
    knownFor: "WT series precision power analyzers",
    about: [
      "Yokogawa Electric Corporation is a Japanese measurement, control and information company renowned for accuracy, reliability and long instrument life.",
      "Its test & measurement portfolio includes the WT series precision power analyzers, ScopeCorder and DLM oscilloscopes, GX/GP paperless recorders, optical test equipment and CA series calibrators — widely used in EV, motor drive, inverter, renewable energy and process industries.",
      "UV Test Solutions supplies Yokogawa test and measurement instruments across India with application support, calibration and after-sales service.",
    ],
    categories: [
      { title: "Power Analyzers", desc: "WT1800E, WT3000E and WT5000 precision power analyzers for inverter, motor and EV efficiency testing." },
      { title: "ScopeCorders", desc: "DL350 and DL950 combining oscilloscope speed with long-term data recording." },
      { title: "Oscilloscopes", desc: "DLM3000/DLM5000 series mixed-signal oscilloscopes." },
      { title: "Recorders & Data Loggers", desc: "GX/GP paperless recorders and DX/GM data acquisition systems." },
      { title: "Calibrators & Sources", desc: "CA series multifunction process calibrators and precision DC sources." },
      { title: "Optical Test", desc: "AQ series OTDRs, optical spectrum analyzers and light sources." },
    ],
    models: [
      { id: "WT5000", title: "Precision Power Analyzer", desc: "Modular 7-input power analyzer with 0.03% basic accuracy for EV, inverter and motor efficiency testing.", tags: ["0.03% accuracy", "7 inputs", "Harmonics"] },
      { id: "WT1800E", title: "High-Performance Power Analyzer", desc: "Up to 6-input power analyzer for three-phase power, harmonics and efficiency measurement.", tags: ["6 inputs", "±0.05%", "Efficiency"] },
      { id: "DL950", title: "ScopeCorder", desc: "High-speed 8-slot ScopeCorder for simultaneous transient capture and long-term recording.", tags: ["Modular", "Long recording", "Isolated inputs"] },
      { id: "DLM3054", title: "Mixed Signal Oscilloscope", desc: "500 MHz 4-channel MSO with 8-bit logic and deep memory for power electronics debug.", tags: ["500 MHz", "4+8 ch MSO", "Deep memory"] },
      { id: "GX20", title: "Paperless Recorder", desc: "Touchscreen paperless recorder for up to 100 channels of process data.", tags: ["Touchscreen", "Up to 100 ch", "Ethernet"] },
      { id: "CA700", title: "Pressure Calibrator", desc: "Handheld pressure calibrator for process instrumentation calibration.", tags: ["Pressure", "Handheld", "Loop power"] },
    ],
  },
  {
    slug: "national-instruments",
    name: "NI (National Instruments)",
    logo: niLogo,
    tagline:
      "LabVIEW, PXI and DAQ — the platform behind automated test and measurement systems since 1976.",
    origin: "Austin, Texas, USA",
    founded: "1976",
    specialty: "Automated test, DAQ & PXI modular instrumentation",
    parent: "Emerson Electric Co.",
    popularIn: "Automated test labs, aerospace & defence, automotive/EV, universities",
    knownFor: "LabVIEW graphical programming & PXI platform",
    about: [
      "National Instruments — now branded NI and part of Emerson — was founded in Austin, Texas in 1976 and pioneered virtual instrumentation: the idea that a PC plus modular hardware and software can replace racks of dedicated benchtop instruments.",
      "NI's portfolio spans LabVIEW graphical system-design software, PXI/PXIe modular instrumentation, CompactDAQ and CompactRIO data acquisition and control platforms, multifunction DAQ devices, and instrument-control interfaces such as GPIB, USB and Ethernet — used to build production test, HIL simulation and validation systems.",
      "NI hardware and LabVIEW are also a teaching standard in Indian engineering colleges, where ELVIS and myDAQ platforms are used for electronics, controls and measurement laboratories.",
      "UV Test Solutions supports Indian R&D labs, EV and power-electronics manufacturers, aerospace and defence programmes and universities with NI-based automated test and data acquisition solutions, including system integration and application guidance.",
    ],
    categories: [
      { title: "Data Acquisition (DAQ)", desc: "USB, PCIe and Ethernet multifunction DAQ devices for analog, digital and counter I/O." },
      { title: "PXI Modular Instruments", desc: "PXI/PXIe chassis, controllers, digitizers, DMMs, source measure units and switches for automated test systems." },
      { title: "CompactRIO & CompactDAQ", desc: "Rugged FPGA-based controllers and modular measurement systems for monitoring, control and HIL." },
      { title: "LabVIEW & Software", desc: "LabVIEW, TestStand, VeriStand, DIAdem and DAQmx drivers for test development and analysis." },
      { title: "Instrument Control", desc: "GPIB, serial and Ethernet interfaces with NI-VISA for controlling third-party instruments." },
      { title: "Academic & Teaching Platforms", desc: "NI ELVIS III and myDAQ platforms for engineering measurement and controls laboratories." },
    ],
    models: [
      { id: "USB-6009", title: "Multifunction DAQ Device", desc: "Low-cost 8-channel, 14-bit USB DAQ device for basic analog and digital measurement.", tags: ["USB", "14-bit", "48 kS/s"] },
      { id: "USB-6212", title: "16-bit Multifunction DAQ", desc: "16 analog inputs at 400 kS/s with analog output, DIO and counters for bench and lab use.", tags: ["16-bit", "400 kS/s", "Bus powered"] },
      { id: "PXIe-1092", title: "9-Slot PXI Express Chassis", desc: "Nine-slot PXIe chassis with high system bandwidth for modular automated test systems.", tags: ["9 slots", "PXIe", "58 GB/s"] },
      { id: "PXIe-4081", title: "PXI Digital Multimeter", desc: "7½-digit PXI DMM with wide measurement range for high-accuracy automated test.", tags: ["7½ digit", "PXI", "LCR"] },
      { id: "cDAQ-9174", title: "CompactDAQ Chassis", desc: "4-slot USB CompactDAQ chassis for mixed sensor measurement with C Series modules.", tags: ["4 slots", "USB", "C Series"] },
      { id: "cRIO-9045", title: "CompactRIO Controller", desc: "Rugged real-time FPGA controller for embedded monitoring, control and HIL applications.", tags: ["Real-time", "FPGA", "Rugged"] },
      { id: "LabVIEW", title: "Graphical Programming Software", desc: "Graphical development environment for measurement, test and control application development.", tags: ["Graphical", "DAQmx", "Automation"] },
      { id: "ELVIS III", title: "Engineering Education Platform", desc: "All-in-one teaching platform with instrumentation for university electronics and controls labs.", tags: ["Education", "12 instruments", "Web-based"] },
    ],
  },
  {
    slug: "wocen",
    name: "Wocen Power Supplies",
    logo: hostedWocenAsset(wocenLogo.url),
    authorisedDistributor: true,
    tagline: "Bidirectional DC power supplies and programmable power sources for EV, battery and power-electronics testing.",
    origin: "Jinan, Shandong, China",
    founded: "2002",
    specialty: "Programmable DC power supplies & bidirectional test systems",
    parent: "Shandong Wocen Power Equipment Co., Ltd.",
    popularIn: "EV powertrain, battery simulation, automotive and energy testing",
    knownFor: "Regenerative DC sources, SiC power conversion and high-power test systems",
    about: [
      "Wocen Power is a Chinese manufacturer of test power supplies and power-system solutions based in Jinan, Shandong. Its company history dates to 2002, and its portfolio serves automotive, aerospace and energy applications.",
      "Its product range includes bidirectional DC test power supplies, programmable DC sources and AC power supplies. Source-and-sink operation and regenerative energy recovery support battery simulation, electric-drive validation and power-electronics testing.",
      "UV TEST SOLUTIONS is an authorised distributor for Wocen Power Supplies in India. Contact us with your required voltage, current, power rating and application to select a suitable Wocen system and request a quote.",
    ],
    categories: [
      { title: "Bidirectional DC Power Supplies", desc: "Regenerative source-and-sink systems for battery simulation, EV drivetrains and DC-bus testing." },
      { title: "Programmable DC Power Supplies", desc: "Programmable DC sources for R&D, component validation and production testing." },
      { title: "AC Power Supplies", desc: "AC test power sources for electrical equipment and power-system validation." },
      { title: "High-Power EV Test Systems", desc: "High-voltage DC test systems for motors, controllers and electric powertrains." },
    ],
    models: [
      { id: "WB5000", title: "SiC Bidirectional DC Test Power Supply", desc: "A regenerative DC test power supply using third-generation silicon-carbide technology. The series covers 20–1200 V and configurations up to 600 kW, with energy recovery to the grid. Ratings depend on the selected configuration.", tags: ["SiC technology", "20–1200 V", "Up to 600 kW"], image: hostedWocenAsset(wocenWb5000.url) },
      { id: "WB3000", title: "High-Frequency Bidirectional DC Power Supply", desc: "High-power bidirectional DC testing for battery simulation and power-electronics validation. The series spans 12–1200 V, up to 1200 A and up to 600 kW, with a specified response time of 2 ms or less. Maximum ratings vary by configuration.", tags: ["12–1200 V", "Bidirectional", "≤2 ms response"], image: hostedWocenAsset(wocenWb3000.url) },
      { id: "HB Series", title: "Bidirectional Programmable DC Power Supply", desc: "A compact 3U source-and-load platform with up to 30 kW per unit. Parallel expansion supports higher-power test requirements for batteries and other DC devices.", tags: ["3U chassis", "Up to 30 kW", "Parallel expansion"], image: hostedWocenAsset(wocenHb.url) },
      { id: "EVWB", title: "EV Powertrain Bidirectional DC Test Supply", desc: "Designed for electric-motor and powertrain testing. The series covers 24–1200 V and power configurations up to 600 kW, with source-and-sink operation for electric-drive validation.", tags: ["EV powertrain", "24–1200 V", "Up to 600 kW"] },
      { id: "MP Series", title: "Programmable DC Test Power Supply", desc: "A programmable DC test source in a 3U chassis, offering automatic wide-range output and fast dynamic response for device testing and laboratory applications.", tags: ["Programmable DC", "3U chassis", "Wide-range output"] },
    ],
  },
  {
    slug: "extech",
    name: "Extech",
    logo: extechLogo,
    tagline: "Portable test, measurement and inspection tools for electrical, HVAC, environmental, laboratory and maintenance work.",
    origin: "United States",
    founded: "1971",
    specialty: "Portable test, measurement & inspection instruments",
    parent: "Teledyne FLIR",
    popularIn: "Electrical, HVAC/R, environmental monitoring, laboratory testing and field maintenance",
    knownFor: "Handheld meters and testers for professional measurement and troubleshooting",
    about: [
      "Extech Instruments has focused on test and measurement tools for professionals and tradespeople since 1971. The brand serves electrical, mechanical, maintenance, safety and environmental applications with portable meters, testers and inspection equipment.",
      "Extech became part of Teledyne FLIR in 2007. Its range includes multimeters, clamp meters, electrical testers and calibrators, dataloggers, borescopes, airflow and air-quality meters, temperature and humidity instruments, sound and light meters, moisture meters, and water-quality tools.",
      "UV Test Solutions helps customers in India identify suitable Extech instruments for electrical testing, HVAC/R service, environmental measurement, laboratory work and field maintenance. Contact us for model availability, current pricing and application support.",
    ],
    categories: [
      { title: "Multimeters & Electrical Testers", desc: "Handheld multimeters, clamp meters, circuit testers and electrical test tools for installation, service and troubleshooting." },
      { title: "HVAC & Air Quality Meters", desc: "Airflow, air-quality, gas, pressure, temperature and humidity instruments for HVAC/R and building service." },
      { title: "Environmental & Laboratory Meters", desc: "Sound, light, moisture, water-quality and other portable meters for environmental monitoring and lab work." },
      { title: "Inspection Cameras & Borescopes", desc: "Videoscopes and inspection cameras for viewing difficult-to-reach equipment and spaces." },
      { title: "Calibrators, Testers & Dataloggers", desc: "Portable calibration, electrical testing and data-logging tools for measurement workflows." },
      { title: "Mechanical Maintenance Tools", desc: "Vibration meters, tachometers, force gauges and related instruments for maintenance diagnostics." },
    ],
    products: extechProducts,
  },
  {
    slug: "flir",
    name: "FLIR (Teledyne FLIR)",
    logo: hostedWocenAsset(flirLogo.url),
    authorisedDistributor: true,
    tagline: "The world's leading thermal imaging cameras — see heat, find faults and prevent failures before they happen.",
    origin: "Wilsonville, Oregon, USA",
    founded: "1978",
    specialty: "Thermal imaging & infrared cameras",
    parent: "Teledyne Technologies",
    popularIn: "Electrical inspection, predictive maintenance, building diagnostics, R&D",
    knownFor: "MSX image enhancement and industry-standard infrared cameras",
    about: [
      "FLIR (now Teledyne FLIR) pioneered commercial thermal imaging in 1978 and remains the global benchmark for infrared cameras. Its patented MSX image enhancement embosses visible-light detail onto thermal images, making hot spots easy to locate and explain.",
      "The range spans pocket-sized C-Series cameras, TG-Series spot thermal cameras, the Exx-Series for industrial inspection, and high-definition T-Series cameras for demanding R&D and utility work — covering electrical panels, motors, bearings, steam traps, building envelopes and more.",
      "UV TEST SOLUTIONS supplies genuine FLIR thermal cameras across India with application guidance, so you pick the right resolution, temperature range and lens for your inspection workload. Request a quote for any FLIR model.",
    ],
    categories: [
      { title: "Pocket Thermal Cameras", desc: "Compact C-Series cameras that fit in a pocket for quick electrical and HVAC checks." },
      { title: "Spot Thermal Cameras", desc: "TG-Series IR imaging thermometers for fast, targeted temperature diagnostics." },
      { title: "Industrial Inspection Cameras", desc: "Exx-Series cameras for predictive maintenance of electrical and mechanical assets." },
      { title: "High-Performance & R&D Cameras", desc: "T-Series and A-Series cameras for utilities, research and continuous monitoring." },
    ],
    models: [
      { id: "FLIR C5", title: "Compact Thermal Camera with WiFi", desc: "A pocket-sized 160 × 120 thermal camera with MSX enhancement, a 5 MP visual camera and built-in WiFi for FLIR Ignite cloud reporting — ideal for electrical panels, HVAC and building inspections.", tags: ["160 × 120 IR", "MSX enhancement", "WiFi + Ignite cloud"], image: hostedWocenAsset(flirC5.url) },
      { id: "FLIR TG165-X", title: "Spot Thermal Camera", desc: "An IR imaging thermometer that shows exactly where to measure, with an 80 × 60 thermal sensor, bullseye laser pointer and -25°C to 300°C range for quick troubleshooting.", tags: ["80 × 60 IR", "Laser pointer", "-25°C to 300°C"], image: hostedWocenAsset(flirTg165x.url) },
      { id: "FLIR E8 Pro", title: "Infrared Camera with Ignite Cloud", desc: "A 320 × 240 (76,800-pixel) thermal camera with MSX, a 3.5-inch touchscreen and one-touch level/span, covering -20°C to 550°C for electrical, mechanical and building diagnostics.", tags: ["320 × 240 IR", "-20°C to 550°C", "Touchscreen"], image: hostedWocenAsset(flirE8pro.url) },
      { id: "FLIR E76", title: "Advanced Thermal Imaging Camera", desc: "A 320 × 240 pistol-grip camera with interchangeable AutoCal lenses, laser-assisted autofocus and up to 1000°C range — built for demanding predictive-maintenance routes.", tags: ["Interchangeable lenses", "Laser autofocus", "Up to 1000°C"], image: hostedWocenAsset(flirE76.url) },
      { id: "FLIR ONE Edge Pro", title: "Wireless Thermal Camera for Mobile", desc: "A wireless 160 × 120 thermal camera that clips to or works remotely from your phone, with MSX and VividIR processing for inspections in awkward or hazardous spots.", tags: ["Wireless to phone", "160 × 120 IR", "MSX + VividIR"] },
    ],
  },
];


export const getBrandBySlug = (slug: string) => brands.find((b) => b.slug === slug);
