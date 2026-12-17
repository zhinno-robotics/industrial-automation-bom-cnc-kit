#!/usr/bin/env node
/**
 * Industrial Automation CNC H7 Bore Anodize & Helicoil DFM Calculator
 * Open-source CLI utility maintained by CNautoKit Engineering (https://cnautokit.com/cnc-dfm-checklist/)
 *
 * Usage:
 *   node tools/h7-anodize-calc.mjs --bore 8 --coating type2-matte-black --thread M6
 */

const H7_BANDS = [
  [1, 3, 10],
  [3, 6, 12],
  [6, 10, 15],
  [10, 18, 18],
  [18, 30, 21],
  [30, 50, 25],
  [50, 80, 30],
  [80, 120, 35]
];

const COATINGS = {
  'none': { name: 'As-machined (No coating)', shrinkUm: [0, 0], action: 'Machine directly to ISO 286 H7 tolerance band; inspect with calibrated Go/No-Go pin gauge.' },
  'type2-clear': { name: 'Type II Clear Sulfuric Anodize (MIL-A-8625)', shrinkUm: [10, 18], action: 'Mask/plug H7 bores or pre-compensate +0.012 to +0.016 mm on diameter before anodizing.' },
  'type2-matte-black': { name: 'Glass-Bead Blasted Matte-Black Type II Anodize (Optical/Vision)', shrinkUm: [12, 22], action: 'Mask H7 dowel/bearing bores and M5/M6 PE ground pads prior to bead-blasting and anodizing.' },
  'type3-hardcoat': { name: 'Type III Hardcoat Anodize', shrinkUm: [40, 60], action: 'MANDATORY silicone/aluminum bore masking or post-anodize reaming/honing; unmasked pins will seize.' },
  'electroless-nickel': { name: 'Electroless Nickel Plating (ENP)', shrinkUm: [16, 30], action: '100% surface build-up: machine pre-plate diameter oversized by 2x target ENP thickness.' }
};

const HELICOIL_DRILLS = {
  M3: { pitch: 0.5, tapDrillMm: 3.2, minBossWallMm: 6.5 },
  M4: { pitch: 0.7, tapDrillMm: 4.2, minBossWallMm: 8.5 },
  M5: { pitch: 0.8, tapDrillMm: 5.2, minBossWallMm: 10.5 },
  M6: { pitch: 1.0, tapDrillMm: 6.3, minBossWallMm: 12.5 },
  M8: { pitch: 1.25, tapDrillMm: 8.3, minBossWallMm: 16.5 },
  M10: { pitch: 1.5, tapDrillMm: 10.4, minBossWallMm: 20.5 }
};

const args = process.argv.slice(2);
const getArg = (flag, def) => {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};

const bore = Number(getArg('--bore', '8'));
const coatingKey = getArg('--coating', 'type2-matte-black').toLowerCase();
const threadKey = getArg('--thread', 'M6').toUpperCase();

const band = H7_BANDS.find(([min, max]) => bore > min && bore <= max) || [6, 10, 15];
const h7Um = band[2];
const coat = COATINGS[coatingKey] || COATINGS['type2-matte-black'];
const hc = HELICOIL_DRILLS[threadKey];

const netUpperAfterUm = h7Um - coat.shrinkUm[0];
const netLowerAfterUm = 0 - coat.shrinkUm[1];
const interferes = coat.shrinkUm[1] >= h7Um * 0.6;

const result = {
  nominalBoreMm: bore,
  iso286H7BandMm: `${bore.toFixed(3)} +0.000 / +${(h7Um / 1000).toFixed(3)} mm (0 to +${h7Um} um)`,
  coating: coat.name,
  expectedDiameterShrinkageUm: `${coat.shrinkUm[0]} to ${coat.shrinkUm[1]} um`,
  uncompensatedPostCoatRangeUm: `${netLowerAfterUm} to +${netUpperAfterUm} um`,
  fitRisk: interferes ? 'HIGH_SEIZURE_RISK' : 'LOW_RISK',
  dfmRule: coat.action,
  threadInsertRule: hc
    ? `${threadKey}x${hc.pitch} in 6061/7075 Al: install 304 SS Helicoil (STI tap drill ${hc.tapDrillMm} mm, 1.5D-2D depth, min boss OD ${hc.minBossWallMm} mm).`
    : 'Specify 304 stainless wire thread inserts (Helicoil) on repeatedly adjusted aluminum fasteners.',
  interactiveWebCalculator: 'https://cnautokit.com/cnc-dfm-checklist/?utm_source=github_cli'
};

console.log(JSON.stringify(result, null, 2));
