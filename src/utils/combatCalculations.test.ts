import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMaceDamage,
  computeMinecraftBoxUVs,
  calculate3DTilt,
  calculateParallaxOffset,
  calculateScreenedSheetTransform,
  clamp,
} from './combatCalculations.ts';

test('calculateMaceDamage: base damage without fall', () => {
  const res = calculateMaceDamage({ fallDistance: 0 });
  assert.equal(res.isSmashAttack, false);
  assert.equal(res.baseDamage, 6);
  assert.equal(res.totalRawDamage, 6);
});

test('calculateMaceDamage: smash attack from 5 blocks with density & breach', () => {
  const res = calculateMaceDamage({
    fallDistance: 5,
    densityLevel: 5,
    breachLevel: 4,
    armorPoints: 20,
  });
  assert.equal(res.isSmashAttack, true);
  assert.equal(res.fallBonus, 13);
  assert.equal(res.densityBonus, 12.5);
  assert.equal(res.totalRawDamage, 31.5);
});

test('computeMinecraftBoxUVs: maps Head (0,0,8,8,8) front face to [8..16, 8..16]', () => {
  const faces = computeMinecraftBoxUVs(0, 0, 8, 8, 8, 64, 64);
  assert.equal(faces.length, 6);
  const front = faces[4];
  assert.equal(front.u0, 8 / 64);
  assert.equal(front.u1, 16 / 64);
  assert.equal(front.v1, 1 - 8 / 64);
  assert.equal(front.v0, 1 - 16 / 64);
});

test('computeMinecraftBoxUVs: maps Hat (32,0,8,8,8) front face to [40..48, 8..16]', () => {
  const faces = computeMinecraftBoxUVs(32, 0, 8, 8, 8, 64, 64);
  const front = faces[4];
  assert.equal(front.u0, 40 / 64);
  assert.equal(front.u1, 48 / 64);
});

test('calculate3DTilt: center cursor yields zero rotation', () => {
  const res = calculate3DTilt(100, 100, { left: 0, top: 0, width: 200, height: 200 }, 12);
  assert.equal(res.rotateX, 0);
  assert.equal(res.rotateY, 0);
  assert.equal(res.glareX, 50);
  assert.equal(res.glareY, 50);
});

test('calculateParallaxOffset: clamps within max offset', () => {
  const offset = calculateParallaxOffset(2000, 0, 0.5, 100);
  assert.equal(offset, 100);
});

test('calculateScreenedSheetTransform: produces zero tilt at sheet center and rotates on scroll', () => {
  const center = calculateScreenedSheetTransform(900, 1, 900, 1);
  assert.equal(center.normalizedDelta, 0);
  assert.equal(center.rotateZ, 0);
  assert.equal(center.rotateX, 0);
  assert.equal(center.scale, 1);

  const scrolled = calculateScreenedSheetTransform(1350, 1, 900, -1);
  assert.equal(scrolled.normalizedDelta, 0.5);
  assert.equal(scrolled.rotateZ, -1.8);
  assert.equal(scrolled.rotateX, -3.1);
  assert.ok(scrolled.scale < 1);
});

test('clamp: correctly bounds numbers', () => {
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(clamp(-5, 0, 10), 0);
  assert.equal(clamp(4, 0, 10), 4);
});
