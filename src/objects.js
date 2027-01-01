import * as THREE from 'three';

const mat = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.8 });

function box(w, h, d, color, x, y, z) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color));
  mesh.position.set(x, y, z);
  return mesh;
}

// Placeholder objects. Later, replace each with your own Blender .glb
export function createObjects() {
  const items = [
    { label: 'VanLife', url: '#', mesh: box(1.4, 0.9, 0.8, '#e8804f', -1.2, 0.45, 0.6) },
    { label: 'Frontend Mentor', url: '#', mesh: box(0.9, 1.3, 0.2, '#f2dfb8', -0.6, 0.65, -1.4) },
    { label: 'GitHub', url: '#', mesh: box(0.8, 0.8, 0.8, '#8a7fd1', 1.3, 0.4, -0.2) },
  ];
  items.forEach(({ mesh, label, url }) => (mesh.userData = { label, url }));
  return items.map((item) => item.mesh);
}

export function createIsland() {
  const island = new THREE.Group();
  island.add(box(5, 0.2, 5, '#4f8a4b', 0, -0.1, 0));
  island.add(box(5, 0.7, 5, '#5a3b2e', 0, -0.55, 0));
  return island;
}

// Text is drawn on a 2D canvas, then used as a texture on a flat plane
export function createWall(lines) {
  const canvas = document.createElement('canvas');
  canvas.width = 1000;
  canvas.height = 800;
  const ctx = canvas.getContext('2d');
  ctx.strokeStyle = ctx.fillStyle = '#7fd1c1';
  ctx.lineWidth = 6;
  ctx.strokeRect(0, 0, 1000, 800);
  ctx.font = '64px monospace';
  lines.forEach((text, i) => ctx.fillText(text, 60, 120 + i * 90));

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(
    new THREE.PlaneGeometry(5, 4),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true }),
  );
}
