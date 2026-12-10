/**
 * Ninja H2R specification data.
 * Sources: Kawasaki / press specifications (as compiled in public references).
 * The 400 km/h figure is a claimed, unverified record attempt.
 */
export const SPEC_TABS = {
  engine: {
    label: "Engine",
    rows: [
      ["Engine type", "Liquid-cooled, 4-stroke, inline-four, DOHC, 16-valve"],
      ["Displacement", "998 cc"],
      ["Bore × stroke", "76.0 × 55.0 mm"],
      ["Compression ratio", "8.3:1"],
      ["Induction", "Two-speed centrifugal supercharger"],
      ["Max power", "310 PS (228 kW) @ 14,000 rpm"],
      ["Ram-air power", "326 hp (243 kW)"],
      ["Max torque", "156 N·m (115 lb·ft) @ 12,500 rpm"],
      ["Transmission", "6-speed, chain final drive"],
      ["Clutch", "Wet, multi-plate, assist & slipper"],
    ],
  },
  chassis: {
    label: "Chassis",
    rows: [
      ["Frame", "High-tensile steel trellis"],
      ["Front suspension", "43 mm fully adjustable inverted fork"],
      ["Rear suspension", "Single-sided swingarm, race-spec monoshock"],
      ["Front brakes", "Dual 330 mm Brembo discs, radial monoblock calipers"],
      ["Rear brake", "250 mm Brembo disc"],
      ["Front tyre", "120/60 R17 racing slick"],
      ["Rear tyre", "190/65 R17 racing slick"],
      ["Rake / trail", "25.1° / 110 mm"],
      ["Electronics", "KTRC, KLCM, KEBC, KQS, ESD, ABS"],
      ["Final drive", "Sealed chain"],
    ],
  },
  dimensions: {
    label: "Dimensions",
    rows: [
      ["Overall length", "2,070 mm"],
      ["Overall width", "770 mm"],
      ["Overall height", "1,160 mm"],
      ["Wheelbase", "1,450 mm"],
      ["Seat height", "830 mm"],
      ["Wet weight", "215.9 kg"],
      ["Fuel capacity", "17.03 L"],
      ["Top speed", "400 km/h — claimed, unverified"],
      ["Use", "Closed course only"],
      ["Model years", "2015 — present"],
    ],
  },
};

/**
 * Modelled torque curve (N·m) at 500 rpm steps, 2,000 → 14,000 rpm.
 * Peak 156 N·m @ 12,500 rpm; power is derived from torque × rpm.
 */
const TORQUE_POINTS = [
  [2000, 82], [2500, 98], [3000, 108], [3500, 116], [4000, 123],
  [4500, 129], [5000, 134], [5500, 138], [6000, 141], [6500, 144],
  [7000, 146], [7500, 148], [8000, 150], [8500, 151.5], [9000, 153],
  [9500, 154], [10000, 155], [10500, 155.5], [11000, 156], [11500, 156],
  [12000, 156], [12500, 156], [13000, 155.8], [13500, 155.6], [14000, 155.6],
];

export const RPM_MIN = 2000;
export const RPM_MAX = 14000;

export function torqueAt(rpm) {
  const clamped = Math.max(RPM_MIN, Math.min(RPM_MAX, rpm));
  for (let i = 1; i < TORQUE_POINTS.length; i++) {
    const [r1, t1] = TORQUE_POINTS[i];
    const [r0, t0] = TORQUE_POINTS[i - 1];
    if (clamped <= r1) {
      const t = (clamped - r0) / (r1 - r0);
      const eased = t * t * (3 - 2 * t);
      return t0 + (t1 - t0) * eased;
    }
  }
  return TORQUE_POINTS[TORQUE_POINTS.length - 1][1];
}

export function powerAt(rpm) {
  /* PS = torque(N·m) × rpm / 7023.7 */
  return (torqueAt(rpm) * Math.max(0, rpm)) / 7023.7;
}
