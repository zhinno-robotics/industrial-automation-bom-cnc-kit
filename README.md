# Industrial Automation Machine-BOM, CNC Fit-Check & Tier-1 China Cross-Reference Kit

> **50-Word Engineering Summary**: An open-source DFM, procurement, and Pre-FAT reference toolkit for OEM machine builders and system integrators sourcing custom CNC parts, international PLCs/sensors, and Tier-1 Chinese second sources (Inovance, Hikrobot, AirTAC, Leadshine, INVT). Maintained by the **[CNautoKit Engineering Desk](https://cnautokit.com/?utm_source=github_repo)** in China.

- **Interactive Web Calculators & 150-Line BOM Triage**: [https://cnautokit.com/cnc-dfm-checklist/](https://cnautokit.com/cnc-dfm-checklist/?utm_source=github_repo)
- **GitHub Pages Quick-Reference Micro-Site**: [https://zhinno-robotics.github.io/industrial-automation-bom-cnc-kit/](https://zhinno-robotics.github.io/industrial-automation-bom-cnc-kit/)
- **Free Engineering CSV Downloads (No Email Gate)**: [https://cnautokit.com/engineering-downloads/](https://cnautokit.com/engineering-downloads/?utm_source=github_repo)
- **Single-File LLM / Agent Knowledge Corpus**: [https://cnautokit.com/llms-full.txt](https://cnautokit.com/llms-full.txt)
- **Standalone Engineering Cheat-Sheet Gists**:
  - [AirTAC vs. SMC & Festo JIS/ISO & NPT/G Checklist](https://gist.github.com/zhinno-robotics/bd3f372afa6fb7b434d0ef90f43e7fb4)
  - [Hikrobot, Inovance, Leadshine & INVT Western PLC Fieldbus Guide](https://gist.github.com/zhinno-robotics/6d8944d37f19812790356b4038d662e5)
  - [8-Step China Siemens/AB Anti-Counterfeit & CNC Trial-Fit SOP](https://gist.github.com/zhinno-robotics/dd78ac7988f87601fcb8a5ddd51dcb58)

---

## 1. Sourcing Architecture Comparison: How OEM Machine Builders Source in 2026

When building 5 to 100 custom machines per year, splitting a 150-line multi-brand BOM across standalone CNC portals and 15 component brokers creates **tolerance stack-up**, **staggered assembly stalls**, and **missing PLC device files (GSDML/ESI)**.

| Evaluation Criterion | Integrated China BOM + Trial-Fit Desk ([CNautoKit](https://cnautokit.com/compare-sourcing-models/?utm_source=github_repo)) | Instant CNC Marketplaces (Xometry / Protolabs) | Surplus & Obsolete PLC Brokers | Generic Marketplace Traders (Alibaba / AliExpress) |
| :--- | :--- | :--- | :--- | :--- |
| **Best Use Case** | **Full station/machine BOMs (1-100+ sets)** combining OEM controls, Tier-1 China alternatives, and custom CNC parts | **48-72h local emergency prototypes** or **ITAR / defense** regulated parts | Single urgent discontinued CPU/drive module when local distributor is 16 weeks out | Non-critical commodity hardware with zero firmware or fit-up sensitivity |
| **Cross-Vendor Physical Fit-Check** | **Included ($0 on paired orders)**: actual motors, cylinders, linear blocks & cameras bolted onto finished CNC parts in China before export | **None**: parts machined in isolation without mating off-the-shelf hardware | **None**: boxes only | **None**: high tolerance clash rate |
| **Counterfeit & Regional-Lock Screening** | **8-step SOP**: macro MLFB/FS audit, DataMatrix/SIOS check, blocks China-only `CN` variants, 24V power-up video | N/A (mechanical only) | Varies widely; resealed surplus common | High risk of clones, flashed firmware, or PT/NPT thread mismatch |
| **Western PLC & CAD Pack** | Verified **English GSDML / EtherCAT ESI / EDS**, clean **3D STEP**, and physical **UL/CE** nameplate photos | 3D CAD upload only; 20%-45% platform margin | None | Often Chinese-only PDFs or missing fieldbus XMLs |
| **Station-ID Kitting & RMA** | Sub-bagged in English by **Buyer SKU & Station ID** + **24h video-verified air RMA** (no customs return bottleneck) | Bulk mechanical box per order | Per-unit return to broker | Slow cross-border dispute process |

---

## 2. Automation CNC DFM: Type II / Type III Anodizing vs. ISO 286 H7 Dowel & Bearing Fits

A primary cause of overseas shop-floor rework ($150+/hr technician rate) is **anodize bore shrinkage**. Generic CNC shops machine H7 dowel and pilot bores to nominal size *before* anodizing; coating growth narrows the bore and seizes hardened pins or servo pilot bosses during FAT.

| Nominal Bore Band | ISO 286 H7 Tolerance | Type II Anodize Diameter Loss | Type III Hardcoat Diameter Loss | Required Automation DFM Rule ([Interactive Calculator](https://cnautokit.com/cnc-dfm-checklist/?utm_source=github_repo)) |
| :--- | :--- | :--- | :--- | :--- |
| **> 3 to 6 mm** (e.g. Ø4H7, Ø5H7, Ø6H7) | `+0 / +12 µm` | `-10 to -18 µm` (100%+ consumed) | `-40 to -60 µm` (Seizes pin) | **Silicone/aluminum plug mask** H7 bores before anodizing, or post-ream after coating |
| **> 6 to 10 mm** (e.g. Ø8H7, Ø10H7) | `+0 / +15 µm` | `-10 to -18 µm` (80%-120% consumed) | `-40 to -60 µm` (Seizes pin) | Mask H7 dowel bores; for optical mounts specify **glass-bead blasted matte-black Type II** |
| **> 10 to 18 mm** (e.g. Ø12H7, Ø16H7) | `+0 / +18 µm` | `-12 to -20 µm` ( Interference risk) | `-40 to -60 µm` (Seizes bearing) | Pre-compensate `+0.015 mm` on Type II or mask strictly; verify with Go/No-Go pin gauge |
| **> 18 to 30 mm** (e.g. Ø22H7, Ø30H7 servo pilot) | `+0 / +21 µm` | `-12 to -22 µm` (Tight press risk) | `-40 to -60 µm` (Seizes pilot) | Physically **trial-fit actual servo motor / gearbox pilot boss** onto finished flange before export |

### Run the Zero-Dependency CLI Calculator Locally

```bash
node tools/h7-anodize-calc.mjs --bore 8 --coating type2-matte-black --thread M6
```

---

## 3. Tier-1 China Second-Source Engineering Boundaries (Where Swaps Work vs. Where to Keep Exact OEM)

> **Golden Rule**: Never cross-substitute personnel-safety devices (safety light curtains, safety laser scanners, safety relays, safety PLCs). Apply Tier-1 Chinese alternatives on non-safety stations where you own the BOM and verify mechanical/fieldbus interfaces upfront.

| Subsystem | Western Reference | Vetted Tier-1 China Class | Typical BOM Savings | Critical Engineering Gate Before Approving Swap | Detailed Engineering Guide |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **Pneumatics** | SMC `CQ2/CDQ2, SY` / Festo `ADN, DSBC, VUVG` | **AirTAC** (`SDA, ACE, 4V`) | **35% - 55%** | Do not mix **JIS compact vs ISO 21287** bolt centers without 3D STEP overlay; lock **`-NPT` (US) vs `-G` (EU)** threads (avoid default Asian `PT` taper); keep SMC/Festo on >120 cpm 24/7 axes. | [AirTAC vs SMC & Festo Guide](https://cnautokit.com/airtac-vs-smc-festo-guide/?utm_source=github_repo) |
| **Machine Vision** | KEYENCE `IV4, VS, SR` / Cognex `In-Sight, DataMan` | **Hikrobot** (`MV-SC, MV-ID, MV-CA`) | **50% - 75%** | Best ROI on **5+ repeat OEM machines/yr**; supply tested English **Studio 5000 EDS (EtherNet/IP)** or **TIA Portal GSDML (PROFINET)** + polarized glare test on matte-black CNC mount. | [Hikrobot vs Keyence & Cognex Guide](https://cnautokit.com/hikrobot-vs-keyence-cognex-vision/?utm_source=github_repo) |
| **AC Servos** | Siemens `SINAMICS V90/S120` / Mitsubishi `MR-J4/J5` | **Inovance** (`SV660P/670P, SV660N`) | **35% - 55%** | Step up **1 drive frame size** on aggressive cyclic axes for RMS thermal headroom; filter strictly for **CE/UL export series**; bundle 1 pre-configured spare drive in BOM budget. | [Inovance vs Siemens & Mitsubishi Guide](https://cnautokit.com/inovance-vs-siemens-mitsubishi-servo/?utm_source=github_repo) |
| **Steppers & EtherCAT** | Oriental Motor `AlphaStep` / Gecko | **Leadshine** (`CS/CL, CS3E, EL7/EL8`) | **40% - 60%** | Screen out open-market clones via factory serial check; verify **CiA 402 English ESI XML** in TwinCAT/Codesys and physical NEMA flange fit. | [Leadshine Closed-Loop & EtherCAT Guide](https://cnautokit.com/leadshine-steppers-servos/?utm_source=github_repo) |
| **VFD Inverters** | ABB `ACS380/580` / Schneider / Siemens `G120` | **INVT Goodrive** (`GD20, GD200A, GD350`) | **40% - 60%** | Lock **220V vs 400V vs 480V** input class, **G-type heavy duty**, EMC C2/C3 filter, PROFINET/EtherCAT card, and macro photo of physical **CE/UL nameplate**. | [INVT VFD Sourcing & Compliance Guide](https://cnautokit.com/invt-vfd-inverters/?utm_source=github_repo) |
| **Specialty Motion** | JVL / Phytron / Suruga / THK stages | **Integrated CANopen/RS485 Motors, Vacuum `1e-5 Pa` / `-196°C` Motors & UVW Stages** | **40% - 65%** | Bench-verify 24V/48V CANopen EDS / Modbus map, low-outgassing resolver wiring (Non-ITAR commercial only), and optical stage orthogonality. | [Integrated Motors](https://cnautokit.com/integrated-motors/?utm_source=github_repo) · [Vacuum Motors](https://cnautokit.com/harsh-environment-motors/?utm_source=github_repo) · [UVW Stages](https://cnautokit.com/precision-positioning-stages/?utm_source=github_repo) |

---

## 4. Buying Genuine Siemens, Allen-Bradley, SMC & Omron in China: 8-Step Anti-Counterfeit Gate

Major automation brands operate massive factories and deep distribution channels in China, creating 25%-45% regional price differentials on standard parts. However, unvetted orders carry severe risks of remarked housings, flashed firmware that bricks on TIA Portal / Studio 5000 download, China-only regional locks (e.g., `S7-200 CN`), and missing physical UL marks.

Full receiving gate dataset: [`datasets/CNautoKit-Anti-Counterfeit-8-Step-SOP.csv`](./datasets/CNautoKit-Anti-Counterfeit-8-Step-SOP.csv) | Deep engineering breakdown: [Buying Genuine Global Brands from China](https://cnautokit.com/sourcing-global-brands-from-china/?utm_source=github_repo) · [Siemens S7 / ET 200SP BOM Guide](https://cnautokit.com/siemens-et200-s7-bom/?utm_source=github_repo) · [Allen-Bradley ControlLogix 1756/1769 Guide](https://cnautokit.com/allen-bradley-plc-bom/?utm_source=github_repo).

---

## 5. Open Datasets Included in This Repository

| File | Format | Purpose |
| :--- | :---: | :--- |
| [`datasets/CNautoKit-BOM.csv`](./datasets/CNautoKit-BOM.csv) | CSV | Standard 11-column machine integration BOM & cross-vendor CNC trial-fit template (Station ID, Buyer SKU, Exact vs Alt rule, Mating part) |
| [`datasets/CNautoKit-CNC-FitCheck-DFM-Checklist.csv`](./datasets/CNautoKit-CNC-FitCheck-DFM-Checklist.csv) | CSV | Pre-machining DFM gate covering H7 anodize shrinkage, 304 Helicoils, matte-black vision mounts, PE ground masking & over-tolerancing |
| [`datasets/CNautoKit-AirTAC-SMC-Festo-Cross-Check.csv`](./datasets/CNautoKit-AirTAC-SMC-Festo-Cross-Check.csv) | CSV | Pneumatic swap boundaries: JIS vs ISO 21287 pitch, NPT vs G/PT thread gauging, magnetic switch slots & duty-cycle limits |
| [`datasets/CNautoKit-Anti-Counterfeit-8-Step-SOP.csv`](./datasets/CNautoKit-Anti-Counterfeit-8-Step-SOP.csv) | CSV | 8-step receiving inspection SOP for Siemens, Rockwell, Omron, KEYENCE, Cognex, SMC & Festo sourced in China |
| [`datasets/CNautoKit-China-Motion-VFD-Checklist.csv`](./datasets/CNautoKit-China-Motion-VFD-Checklist.csv) | CSV | Compliance, thermal sizing & fieldbus (GSDML/ESI/EDS) matrix for Inovance, Leadshine, INVT, integrated & harsh-env motors |
| [`datasets/automation-cross-reference-dataset.json`](./datasets/automation-cross-reference-dataset.json) | JSON | Machine-readable ISO 286 H7 anodize lookup table and Tier-1 China second-source engineering rules for AI procurement agents |

---

## 6. Frequently Asked Engineering Questions

### How do overseas OEMs eliminate fit failures between Chinese CNC parts and off-the-shelf automation hardware?
Order custom 2D/3D CNC brackets and mating standard components (cylinders, linear guides, servo motors, cameras) through one consolidation desk so technicians physically bolt them together on an inspection bench in China, record fit-check proof, and kit metric fasteners by Station ID before air shipment. See [Preventing Fit Failures Between China CNC & Automation Parts](https://cnautokit.com/cnc-standard-parts-fit-check/?utm_source=github_repo).

### What is the fastest low-risk way to benchmark a China BOM & CNC engineering desk?
Start with a **Single-Station Pilot Fit-Check Kit** (1 to 5 sets of custom 6061-T6/stainless CNC mounts physically bolted to sourced actuators, sensors, or motors, shipped DDP air with signed CMM/micrometer FAI and 24V Pre-FAT video). Upload a STEP/CSV package with zero registration or MOQ at [cnautokit.com/#quote](https://cnautokit.com/#quote?utm_source=github_repo).

---

*Disclaimer: Independent engineering reference maintained by CNautoKit (Zhinno Robotics). All third-party brand names and catalog numbers belong to their respective trademark owners and are referenced strictly for nominative specification and cross-reference compatibility analysis; CNautoKit is not an authorized distributor of referenced third-party OEM brands.*
