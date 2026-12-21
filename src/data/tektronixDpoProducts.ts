import type { BrandProduct } from './brandsData';
const scopeImage = 'https://www.tek.com/-/media/images/product-series/1-series-dpo-digital-phospher-oscilloscope/1-series-dpo-2-channel-oscilloscope-right-side_v1.png?h=467&iar=0&w=840';
const msoImage = 'https://www.tek.com/-/media/images/product-series/2-series-mso/tektronix-2-series-portable-oscilloscope.jpg?h=301&iar=0&w=540';
const mdoImage = 'https://www.tek.com/-/media/sites/default/files/2019-08/3-series_mdo.jpg?h=207&w=237';
const daqImage = 'https://www.tek.com/-/media/images/product-series/daq6500/daq6510-displays.png?h=793&iar=0&w=640';
const meterImage = 'https://www.tek.com/-/media/images/product-series/dmm6500/dmm6500_meascapabilities.jpeg?h=417&iar=0&w=640';
const probeImage = 'https://www.tek.com/-/media/images/product-series/current-probe/a622-current-probe.png';

const dpoPriceUrl = 'https://www.tek.com/en/products/oscilloscopes/1-series-dpo-digital-phosphor-oscilloscope';
const dpoDatasheet = 'https://download.tek.com/datasheet/1SeriesDPO-Oscilloscope-Datasheet-EN-48W-74276-0_10Nov2026.pdf';
const dpoDescription = '12-bit digital phosphor oscilloscope with a 7-inch touchscreen, 10 Mpoint record length, built-in measurements, protocol decode, DVM and frequency counter. S models add a built-in arbitrary/function generator and Bode plot capability.';
const dpo = (model: string, stockQty: number, slug: string, withAfG = false): BrandProduct => ({
  model,
  name: `Tektronix ${model} 1 Series DPO Oscilloscope${withAfG ? ' with AFG' : ''}`,
  category: '1 Series DPO Oscilloscope',
  description: dpoDescription,
  stockQty,
  priceNote: 'Tektronix does not publish an India list price on this page. Contact us for current India pricing and the configured package quote.',
  officialPriceUrl: dpoPriceUrl,
  datasheetUrl: dpoDatasheet,
  image: scopeImage,
  slug,
});

const common = (item: Omit<BrandProduct, 'image'>, image = scopeImage): BrandProduct => ({ ...item, image });

export const tektronixDpoProducts: BrandProduct[] = [
  common({ model: 'A622', name: 'Tektronix A622 100 A AC/DC Current Probe', category: 'Current Probe', description: 'Clamp-on Hall-effect AC/DC current probe with 100 A peak range, 100 kHz bandwidth, BNC output and automatic scaling support with compatible Tektronix oscilloscopes.', stockQty: 2, priceNote: 'Tektronix does not publish an India list price on this page. Contact us for current India pricing.', officialPriceUrl: 'https://www.tek.com/en/products/oscilloscopes/oscilloscope-probes/current-probe', datasheetUrl: 'https://download.tek.com/datasheet/A621-A622-Current-Probes-Datasheet-60W150813.pdf', slug: 'a622' }, probeImage),
  common({ model: 'MSO24 2-BW-100', name: 'Tektronix MSO24 2-BW-100 2 Series MSO, 100 MHz', category: '2 Series MSO Oscilloscope', description: 'Portable mixed-signal oscilloscope configuration with four analog channels, 16 digital channels, 100 MHz bandwidth, up to 2.5 GS/s sample rate and 10 Mpoint record length.', stockQty: 3, priceNote: 'Tektronix lists this instrument for configure and quote; contact us for current India pricing.', officialPriceUrl: 'https://www.tek.com/en/products/oscilloscopes/2-series-mso-portable-oscilloscope', datasheetUrl: 'https://download.tek.com/datasheet/2SseriesMSO-Datasheet-48W738576.pdf', slug: 'mso24-2-bw-100' }, msoImage),
  common({ model: 'MSO24 2-BW-200', name: 'Tektronix MSO24 2-BW-200 2 Series MSO, 200 MHz', category: '2 Series MSO Oscilloscope', description: 'Portable mixed-signal oscilloscope configuration with four analog channels, 16 digital channels, 200 MHz bandwidth, up to 2.5 GS/s sample rate and 10 Mpoint record length.', stockQty: 4, priceNote: 'Tektronix lists this instrument for configure and quote; contact us for current India pricing.', officialPriceUrl: 'https://www.tek.com/en/products/oscilloscopes/2-series-mso-portable-oscilloscope', datasheetUrl: 'https://download.tek.com/datasheet/2SseriesMSO-Datasheet-48W738576.pdf', slug: 'mso24-2-bw-200' }, msoImage),
  common({ model: 'DAQ6510', name: 'Keithley DAQ6510 Data Acquisition and Logging Multimeter System', category: 'Data Acquisition / Digital Multimeter', description: 'Touchscreen data acquisition and logging multimeter system with up to 80 channels, up to 15 measurement functions, a 1 Msample/s digitizer and visual test setup and analysis tools.', stockQty: 1, priceNote: 'Contact us for current India pricing and configuration.', officialPriceUrl: 'https://www.tek.com/en/products/keithley/digital-multimeter/keithley-daq6510', datasheetUrl: 'https://download.tek.com/datasheet/DAQ6510_Datasheet_1KW-61317-0_102120.pdf', slug: 'daq6510' }, daqImage),
  common({ model: 'DAQ6510/7700', name: 'Keithley DAQ6510 with 7700 20-Channel Multiplexer', category: 'Data Acquisition System', description: 'DAQ6510 data acquisition and logging multimeter system bundled with the 7700 20-channel differential multiplexer module for automated multi-point measurements.', stockQty: 1, priceNote: 'Contact us for current India pricing for the complete DAQ6510/7700 package.', officialPriceUrl: 'https://www.tek.com/en/products/keithley/digital-multimeter/keithley-daq6510', datasheetUrl: 'https://download.tek.com/datasheet/DAQ6510_Datasheet_1KW-61317-0_102120.pdf', slug: 'daq6510-7700' }, daqImage),
  dpo('DPO1052', 7, 'dpo1052-standard'),
  dpo('DPO1052 + R3', 7, 'dpo1052'),
  dpo('DPO1052S', 2, 'dpo1052s-standard', true),
  dpo('DPO1052S + R3', 2, 'dpo1052s', true),
  dpo('DPO1072', 7, 'dpo1072-standard'),
  dpo('DPO1072 + R3', 7, 'dpo1072'),
  dpo('DPO1072S', 2, 'dpo1072s-standard', true),
  dpo('DPO1072S + R3', 2, 'dpo1072s', true),
  dpo('DPO1102', 8, 'dpo1102-standard'),
  dpo('DPO1102 + R3', 8, 'dpo1102'),
  dpo('DPO1102S', 2, 'dpo1102s-standard', true),
  dpo('DPO1102S + R3', 2, 'dpo1102s', true),
  common({ model: 'DMM6500', name: 'Keithley DMM6500 6½-Digit Bench/System Digital Multimeter', category: 'Digital Multimeter', description: '6½-digit touchscreen bench/system multimeter with up to 15 measurement functions, 1 Msample/s 16-bit digitizer, graphing and data analysis.', stockQty: 4, priceNote: 'Contact us for current India pricing and configuration.', officialPriceUrl: 'https://www.tek.com/en/products/keithley/digital-multimeter/dmm6500-6-5-digit-multimeter', datasheetUrl: 'https://download.tek.com/datasheet/1KW-61315-0_DMM6500_Datasheet_050523.pdf', slug: 'dmm6500' }, meterImage),
  common({ model: 'MDO34 3-BW-200', name: 'Tektronix MDO34 3 Series Mixed Domain Oscilloscope, 4 Channel', category: '3 Series MDO Oscilloscope', description: 'Four-channel mixed-domain oscilloscope platform with integrated spectrum analysis, 10 Mpoint record length, up to 5 GS/s sample rate and optional digital channels. 3-BW-200 is the listed 200 MHz bandwidth configuration.', stockQty: 1, priceNote: 'Contact us for current India pricing for the MDO34 3-BW-200 configuration.', officialPriceUrl: 'https://www.tek.com/en/products/oscilloscopes/3-series-mdo-mixed-domain-oscilloscope', datasheetUrl: 'https://download.tek.com/datasheet/MDO3-Datasheet-EN-US-48W-61535-8.pdf', slug: 'mdo34-3-bw-200' }, mdoImage),
];
