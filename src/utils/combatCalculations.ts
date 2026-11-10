/**
 * Pure calculation utilities for Minecraft Mace combat mechanics,
 * 64x64 Minecraft Skin UV mapping, scroll-wise screened rotations, and parallax math.
 */

export interface MaceDamageParams {
  fallDistance: number;
  densityLevel?: number;
  breachLevel?: number;
  armorPoints?: number;
}

export interface MaceDamageResult {
  baseDamage: number;
  fallBonus: number;
  densityBonus: number;
  totalRawDamage: number;
  effectiveArmor: number;
  finalDamage: number;
  isSmashAttack: boolean;
}

/**
 * Calculates Minecraft 1.21+ / LT2 Mace smash attack damage
 */
export function calculateMaceDamage({
  fallDistance,
  densityLevel = 5,
  breachLevel = 4,
  armorPoints = 20,
}: MaceDamageParams): MaceDamageResult {
  const clampedFall = Math.max(0, fallDistance);
  const isSmashAttack = clampedFall > 1.5;

  const baseDamage = 6;

  let fallBonus = 0;
  if (isSmashAttack) {
    if (clampedFall <= 3) {
      fallBonus = clampedFall * 3;
    } else if (clampedFall <= 8) {
      fallBonus = 3 * 3 + (clampedFall - 3) * 2;
    } else {
      fallBonus = 3 * 3 + 5 * 2 + (clampedFall - 8) * 1;
    }
  }

  const clampedDensity = Math.max(0, Math.min(5, densityLevel));
  const densityBonus = isSmashAttack ? clampedFall * (0.5 * clampedDensity) : 0;

  const totalRawDamage = baseDamage + fallBonus + densityBonus;

  const clampedBreach = Math.max(0, Math.min(4, breachLevel));
  const armorReductionMultiplier = Math.max(0, 1 - clampedBreach * 0.15);
  const effectiveArmor = Math.max(0, armorPoints * armorReductionMultiplier);

  const damageMitigation = Math.min(0.8, (effectiveArmor / 30) * 0.7);
  const finalDamage = Number((totalRawDamage * (1 - damageMitigation)).toFixed(1));

  return {
    baseDamage,
    fallBonus: Number(fallBonus.toFixed(1)),
    densityBonus: Number(densityBonus.toFixed(1)),
    totalRawDamage: Number(totalRawDamage.toFixed(1)),
    effectiveArmor: Number(effectiveArmor.toFixed(1)),
    finalDamage,
    isSmashAttack,
  };
}

export interface FaceUVRect {
  u0: number;
  v0: number;
  u1: number;
  v1: number;
}

/**
 * Computes normalized [0..1] UV rectangles for all 6 faces of a Three.js BoxGeometry
 * following the official 64x64 Minecraft Skin specification.
 */
export function computeMinecraftBoxUVs(
  u: number,
  v: number,
  w: number,
  h: number,
  d: number,
  texW = 64,
  texH = 64
): FaceUVRect[] {
  const toUV = (px: number, py: number, pw: number, ph: number): FaceUVRect => ({
    u0: px / texW,
    v0: 1 - (py + ph) / texH,
    u1: (px + pw) / texW,
    v1: 1 - py / texH,
  });

  return [
    toUV(u + d + w, v + d, d, h),
    toUV(u, v + d, d, h),
    toUV(u + d, v, w, d),
    toUV(u + d + w, v, w, d),
    toUV(u + d, v + d, w, h),
    toUV(u + d + w + d, v + d, w, h),
  ];
}

/**
 * Calculates 3D perspective tilt angles from relative mouse coordinates
 */
export function calculate3DTilt(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxTiltDeg = 12
): { rotateX: number; rotateY: number; glareX: number; glareY: number } {
  if (rect.width <= 0 || rect.height <= 0) {
    return { rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 };
  }

  const relativeX = clientX - rect.left;
  const relativeY = clientY - rect.top;

  const pctX = (relativeX / rect.width) * 2 - 1;
  const pctY = (relativeY / rect.height) * 2 - 1;

  const clampedX = Math.max(-1, Math.min(1, pctX));
  const clampedY = Math.max(-1, Math.min(1, pctY));

  return {
    rotateX: Number((-clampedY * maxTiltDeg).toFixed(2)),
    rotateY: Number((clampedX * maxTiltDeg).toFixed(2)),
    glareX: Number(((clampedX + 1) * 50).toFixed(1)),
    glareY: Number(((clampedY + 1) * 50).toFixed(1)),
  };
}

/**
 * Calculates scroll-driven parallax translation offset
 */
export function calculateParallaxOffset(
  scrollY: number,
  elementTop: number,
  speed = 0.15,
  maxOffset = 120
): number {
  const delta = (scrollY - elementTop) * speed;
  return Math.max(-maxOffset, Math.min(maxOffset, Number(delta.toFixed(1))));
}

export interface ScreenedSheetTransform {
  normalizedDelta: number;
  rotateZ: number;
  rotateX: number;
  rotateY: number;
  parallaxY: number;
  parallaxX: number;
  scale: number;
  watermarkShiftX: number;
  stampRotation: number;
}

/**
 * Computes multi-axis scroll-wise screened rotations and parallax offsets for a full-bleed paper sheet
 */
export function calculateScreenedSheetTransform(
  scrollY: number,
  sheetIndex: number,
  viewportHeight = 900,
  direction: 1 | -1 = 1
): ScreenedSheetTransform {
  const safeVh = Math.max(300, viewportHeight);
  const sheetCenterY = sheetIndex * safeVh;
  const rawDelta = (scrollY - sheetCenterY) / safeVh;
  const normalizedDelta = clamp(Number(rawDelta.toFixed(3)), -1.5, 1.5);

  const rotateZ = Number((normalizedDelta * 3.6 * direction).toFixed(2));
  const rotateX = Number((normalizedDelta * -6.2).toFixed(2));
  const rotateY = Number((normalizedDelta * 4.0 * direction).toFixed(2));
  const parallaxY = Number((normalizedDelta * -90).toFixed(1));
  const parallaxX = Number((normalizedDelta * 40 * direction).toFixed(1));
  const scale = Number((1 - Math.min(0.08, Math.abs(normalizedDelta) * 0.045)).toFixed(3));
  const watermarkShiftX = Number((normalizedDelta * 220 * direction).toFixed(1));
  const stampRotation = Number((((scrollY * 0.18 + sheetIndex * 72) % 360 + 360) % 360).toFixed(1));

  return {
    normalizedDelta,
    rotateZ,
    rotateX,
    rotateY,
    parallaxY,
    parallaxX,
    scale,
    watermarkShiftX,
    stampRotation,
  };
}

/**
 * Clamps a number between min and max bounds
 */
export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}
