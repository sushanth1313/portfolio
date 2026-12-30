import * as THREE from 'three';

/**
 * Procedural PBR architectural texture generator (Carrara white marble,
 * brushed silver metal, and fluted gallery plaster).
 * Deterministic, fast, and zero external network dependency.
 */

let cachedMarble = null;
let cachedMetal = null;
let cachedFluted = null;
const marbleRepeatCache = new Map();
const flutedRepeatCache = new Map();

function makeNoise(seed = 1) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function getMarbleTextures(repeatX = 4, repeatY = 4) {
  if (!cachedMarble) {
    const size = 512;
    const colorCanvas = document.createElement('canvas');
    colorCanvas.width = size;
    colorCanvas.height = size;
    const ctx = colorCanvas.getContext('2d');

    // Warm ivory-white marble base
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, '#FAF9F7');
    grad.addColorStop(0.5, '#F3F2F0');
    grad.addColorStop(1, '#F8F7F5');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const rand = makeNoise(42);

    // Soft mineral clouds
    for (let i = 0; i < 45; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 40 + rand() * 110;
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, 'rgba(182, 186, 194, 0.11)');
      g.addColorStop(1, 'rgba(248, 248, 248, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }

    // Organic Carrara veins
    for (let v = 0; v < 18; v++) {
      ctx.beginPath();
      let x = rand() * size;
      let y = rand() * size;
      ctx.moveTo(x, y);
      const steps = 16;
      const angleBase = (rand() - 0.5) * 1.4;
      for (let s = 0; s < steps; s++) {
        x += Math.cos(angleBase + (rand() - 0.5) * 0.9) * (size / steps);
        y += Math.sin(angleBase + (rand() - 0.5) * 0.9) * (size / steps) + 12;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle =
        v % 3 === 0
          ? 'rgba(130, 136, 148, 0.22)'
          : 'rgba(165, 162, 156, 0.16)';
      ctx.lineWidth = v % 4 === 0 ? 2.4 : 1.1;
      ctx.stroke();
    }

    // Architectural stone tile joints
    ctx.strokeStyle = 'rgba(160, 166, 176, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(0.75, 0.75, size - 1.5, size - 1.5);
    ctx.beginPath();
    ctx.moveTo(size / 2, 0);
    ctx.lineTo(size / 2, size);
    ctx.moveTo(0, size / 2);
    ctx.lineTo(size, size / 2);
    ctx.stroke();

    const map = new THREE.CanvasTexture(colorCanvas);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.colorSpace = THREE.SRGBColorSpace;

    // Matching roughness map (veins slightly rougher than polished stone)
    const roughCanvas = document.createElement('canvas');
    roughCanvas.width = size;
    roughCanvas.height = size;
    const rctx = roughCanvas.getContext('2d');
    rctx.fillStyle = '#404040';
    rctx.fillRect(0, 0, size, size);
    rctx.globalAlpha = 0.35;
    rctx.drawImage(colorCanvas, 0, 0);
    const roughnessMap = new THREE.CanvasTexture(roughCanvas);
    roughnessMap.wrapS = THREE.RepeatWrapping;
    roughnessMap.wrapT = THREE.RepeatWrapping;

    cachedMarble = { map, roughnessMap };
  }

  const key = `${repeatX}x${repeatY}`;
  if (marbleRepeatCache.has(key)) {
    return marbleRepeatCache.get(key);
  }

  const mapClone = cachedMarble.map.clone();
  mapClone.repeat.set(repeatX, repeatY);
  mapClone.needsUpdate = true;

  const roughClone = cachedMarble.roughnessMap.clone();
  roughClone.repeat.set(repeatX, repeatY);
  roughClone.needsUpdate = true;

  const pair = { map: mapClone, roughnessMap: roughClone };
  marbleRepeatCache.set(key, pair);
  return pair;
}

export function getBrushedMetalTextures() {
  if (!cachedMetal) {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#D4D9E2';
    ctx.fillRect(0, 0, size, size);

    const rand = makeNoise(108);
    for (let y = 0; y < size; y++) {
      const lum = 195 + Math.floor(rand() * 36);
      ctx.fillStyle = `rgb(${lum}, ${lum + 3}, ${lum + 7})`;
      ctx.fillRect(0, y, size, 1);
    }

    const map = new THREE.CanvasTexture(canvas);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.colorSpace = THREE.SRGBColorSpace;
    cachedMetal = { map };
  }
  return cachedMetal;
}

export function getFlutedWallTextures(repeatX = 6, repeatY = 2) {
  if (!cachedFluted) {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    const flutes = 16;
    const step = size / flutes;
    for (let i = 0; i < flutes; i++) {
      const x = i * step;
      const g = ctx.createLinearGradient(x, 0, x + step, 0);
      g.addColorStop(0, '#E3E5E9');
      g.addColorStop(0.25, '#FAF9F7');
      g.addColorStop(0.75, '#F5F4F2');
      g.addColorStop(1, '#DCE0E6');
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, step, size);
    }

    const map = new THREE.CanvasTexture(canvas);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.colorSpace = THREE.SRGBColorSpace;
    cachedFluted = { map };
  }

  const key = `${repeatX}x${repeatY}`;
  if (flutedRepeatCache.has(key)) {
    return flutedRepeatCache.get(key);
  }

  const clone = cachedFluted.map.clone();
  clone.repeat.set(repeatX, repeatY);
  clone.needsUpdate = true;
  const result = { map: clone };
  flutedRepeatCache.set(key, result);
  return result;
}
