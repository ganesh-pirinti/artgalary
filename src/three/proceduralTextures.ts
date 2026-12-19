import * as THREE from 'three';

export interface StoneTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

export function createLimestoneTextures(
  baseHex = '#ece5d7',
  tileGrid = true
): StoneTextureSet {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  cCtx.fillStyle = baseHex;
  cCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#8f8f8f';
  rCtx.fillRect(0, 0, size, size);

  // Subtle mineral speckles and travertine strata
  for (let i = 0; i < 4000; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = Math.random() * 2.2 + 0.4;
    const light = Math.random() > 0.5;
    cCtx.fillStyle = light ? 'rgba(255,252,245,0.055)' : 'rgba(115,103,86,0.05)';
    cCtx.beginPath();
    cCtx.arc(x, y, r, 0, Math.PI * 2);
    cCtx.fill();

    bCtx.fillStyle = light ? 'rgba(205,205,205,0.08)' : 'rgba(65,65,65,0.08)';
    bCtx.fillRect(x, y, r, r * 0.7);
  }

  for (let i = 0; i < 46; i++) {
    const y = Math.random() * size;
    const h = Math.random() * 6 + 1;
    cCtx.fillStyle = 'rgba(145, 132, 112, 0.042)';
    cCtx.fillRect(0, y, size, h);
    rCtx.fillStyle = 'rgba(175, 175, 175, 0.08)';
    rCtx.fillRect(0, y, size, h);
  }

  if (tileGrid) {
    const step = size / 2;
    cCtx.strokeStyle = 'rgba(108, 97, 81, 0.16)';
    cCtx.lineWidth = 2;
    bCtx.strokeStyle = 'rgba(38, 38, 38, 0.5)';
    bCtx.lineWidth = 2;
    rCtx.strokeStyle = 'rgba(220, 220, 220, 0.4)';
    rCtx.lineWidth = 2;

    for (let pos = step; pos < size; pos += step) {
      cCtx.beginPath();
      cCtx.moveTo(pos, 0);
      cCtx.lineTo(pos, size);
      cCtx.moveTo(0, pos);
      cCtx.lineTo(size, pos);
      cCtx.stroke();

      bCtx.beginPath();
      bCtx.moveTo(pos, 0);
      bCtx.lineTo(pos, size);
      bCtx.moveTo(0, pos);
      bCtx.lineTo(size, pos);
      bCtx.stroke();

      rCtx.beginPath();
      rCtx.moveTo(pos, 0);
      rCtx.lineTo(pos, size);
      rCtx.moveTo(0, pos);
      rCtx.lineTo(size, pos);
      rCtx.stroke();
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap, roughnessMap };
}

export function createWalnutTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#33241b';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 160; i++) {
    const y = (i / 160) * size;
    const thickness = Math.random() * 3 + 1;
    ctx.fillStyle =
      i % 2 === 0 ? 'rgba(24, 15, 10, 0.24)' : 'rgba(72, 51, 37, 0.18)';
    ctx.fillRect(0, y, size, thickness);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

export function createCanvasWeaveBump(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(210,210,210,0.16)' : 'rgba(60,60,60,0.16)';
    ctx.fillRect(0, y, size, 2);
  }
  for (let x = 0; x < size; x += 4) {
    ctx.fillStyle = x % 8 === 0 ? 'rgba(210,210,210,0.14)' : 'rgba(60,60,60,0.14)';
    ctx.fillRect(x, 0, 2, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 10);
  return tex;
}

export function createPlaqueTexture(numberLabel: string): THREE.CanvasTexture {
  const w = 128;
  const h = 56;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#25211c';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#b49257';
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, w - 8, h - 8);

  ctx.fillStyle = '#efe7d6';
  ctx.font = '500 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(numberLabel, w / 2, h / 2 + 1);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSoftGlowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, 'rgba(255, 245, 224, 0.85)');
  grad.addColorStop(0.45, 'rgba(255, 240, 210, 0.25)');
  grad.addColorStop(1, 'rgba(255, 240, 210, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  return new THREE.CanvasTexture(canvas);
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, size, size);
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.16,
    size / 2,
    size / 2,
    size * 0.5
  );
  grad.addColorStop(0, 'rgba(12, 10, 8, 0.52)');
  grad.addColorStop(0.65, 'rgba(12, 10, 8, 0.22)');
  grad.addColorStop(1, 'rgba(12, 10, 8, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  return new THREE.CanvasTexture(canvas);
}
