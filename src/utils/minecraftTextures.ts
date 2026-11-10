import * as THREE from 'three';
import { computeMinecraftBoxUVs } from './combatCalculations';

/**
 * Exact 64x64 Minecraft Skin for CrucibleXD
 * Fetched from Mojang Session Server (UUID: e626cb83e3f1414e8e86e10f4ebf716c)
 * Texture hash: 6d124d0b25207e0b5c6ed1380e6ea11d2ef71c1ee5d82cd1cdf7e4bb33ba2a2c
 */
export const CRUCIBLEXD_UUID = 'e626cb83-e3f1-414e-8e86-e10f4ebf716c';
export const CRUCIBLEXD_SKIN_DATA_URI =
  'data:image/png;base64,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';

/**
 * Applies exact 64x64 Minecraft skin UVs onto a Three.js BoxGeometry.
 */
export function applyMinecraftBoxUVs(
  geometry: THREE.BoxGeometry,
  u: number,
  v: number,
  w: number,
  h: number,
  d: number,
  texW = 64,
  texH = 64
): THREE.BoxGeometry {
  const faceUVs = computeMinecraftBoxUVs(u, v, w, h, d, texW, texH);
  const uvAttr = geometry.attributes.uv as THREE.BufferAttribute;

  for (let faceIdx = 0; faceIdx < 6; faceIdx++) {
    const { u0, v0, u1, v1 } = faceUVs[faceIdx];
    const baseVertex = faceIdx * 4;
    // Three.js BoxGeometry vertex order per face:
    // 0: top-left, 1: top-right, 2: bottom-left, 3: bottom-right
    uvAttr.setXY(baseVertex + 0, u0, v1);
    uvAttr.setXY(baseVertex + 1, u1, v1);
    uvAttr.setXY(baseVertex + 2, u0, v0);
    uvAttr.setXY(baseVertex + 3, u1, v0);
  }

  uvAttr.needsUpdate = true;
  return geometry;
}

/**
 * Loads the real CrucibleXD 64x64 Minecraft skin texture with crisp NearestFilter
 */
export function createCrucibleSkinTexture(onLoaded?: () => void): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = false;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    ctx.clearRect(0, 0, 64, 64);
    ctx.drawImage(img, 0, 0, 64, 64);
    texture.needsUpdate = true;
    if (onLoaded) onLoaded();
  };
  img.src = CRUCIBLEXD_SKIN_DATA_URI;

  return texture;
}

/**
 * Creates LT2 / Minecraft Heavy Core Mace texture matching CrucibleXD's Rift Violet + Bone White palette
 */
export function createMaceTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d')!;

  // Obsidian Void Base
  ctx.fillStyle = '#0c0818';
  ctx.fillRect(0, 0, 32, 32);

  // Heavy Metallic Bevel
  ctx.strokeStyle = '#2a1f4a';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 30, 30);

  // Bone-White Crown Corner Rivets (matches CrucibleXD Hat layer)
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(2, 2, 5, 5);
  ctx.fillRect(25, 2, 5, 5);
  ctx.fillRect(2, 25, 5, 5);
  ctx.fillRect(25, 25, 5, 5);

  // Electric Violet & Magenta Rift Core
  ctx.fillStyle = '#581c87';
  ctx.fillRect(8, 8, 16, 16);
  ctx.fillStyle = '#a855f7';
  ctx.fillRect(10, 10, 12, 12);
  ctx.fillStyle = '#e879f9';
  ctx.fillRect(12, 12, 8, 8);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(14, 14, 4, 4);

  // Rift Slash Energy Lines
  ctx.fillStyle = '#c084fc';
  ctx.fillRect(15, 0, 2, 32);
  ctx.fillRect(0, 15, 32, 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
