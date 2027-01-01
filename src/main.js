import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createObjects, createIsland, createWall } from './objects.js';

const canvas = document.querySelector('#scene');
const label = document.querySelector('#label');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

const scene = new THREE.Scene();

// Orthographic camera = no perspective, which gives the isometric look
const camera = new THREE.OrthographicCamera();
camera.position.set(10, 8, 10);

const controls = new OrbitControls(camera, canvas);
controls.target.set(0, 1.2, 0);
controls.enableDamping = true;
controls.enablePan = false;
controls.enableZoom = false;
controls.minAzimuthAngle = 0;          // limit rotation so the
controls.maxAzimuthAngle = Math.PI / 2; // walls stay behind
controls.minPolarAngle = controls.maxPolarAngle = Math.acos(1 / Math.sqrt(3));

scene.add(new THREE.AmbientLight('#ffffff', 1.4));
const sun = new THREE.DirectionalLight('#ffe2b0', 2);
sun.position.set(4, 8, 6);
scene.add(sun);

const floor = new THREE.GridHelper(40, 40, '#2c6d70', '#2c6d70');
floor.position.y = -0.9;
scene.add(floor, createIsland());

const leftWall = createWall(['Welcome to my', 'homepage']);
leftWall.position.set(-2.5, 2, 0);
leftWall.rotation.y = Math.PI / 2;
const backWall = createWall(['Hover to see where', 'it leads. Click', 'to open it.']);
backWall.position.set(0, 2, -2.5);
scene.add(leftWall, backWall);

const objects = createObjects();
scene.add(...objects);

// --- Raycasting ---
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downX = 0;
let downY = 0;

function pick(event) {
  pointer.set((event.clientX / innerWidth) * 2 - 1, -(event.clientY / innerHeight) * 2 + 1);
  raycaster.setFromCamera(pointer, camera);
  // true = also check children (needed once you load GLB groups)
  let hit = raycaster.intersectObjects(objects, true)[0]?.object;
  while (hit && !hit.userData.url) hit = hit.parent;
  return hit;
}

canvas.addEventListener('pointermove', (e) => {
  const hit = pick(e);
  canvas.style.cursor = hit ? 'pointer' : 'grab';
  label.hidden = !hit;
  if (!hit) return;
  label.textContent = hit.userData.label;
  label.style.left = `${e.clientX}px`;
  label.style.top = `${e.clientY}px`;
});

canvas.addEventListener('pointerdown', (e) => ([downX, downY] = [e.clientX, e.clientY]));
canvas.addEventListener('pointerup', (e) => {
  if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return; // it was a drag
  const hit = pick(e);
  if (hit) location.href = hit.userData.url;
});

function resize() {
  const aspect = innerWidth / innerHeight;
  const size = Math.max(8, 8.5 / aspect); // fits wide and tall screens
  camera.left = (-size * aspect) / 2;
  camera.right = (size * aspect) / 2;
  camera.top = size / 2;
  camera.bottom = -size / 2;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight, false);
}
addEventListener('resize', resize);
resize();

renderer.setAnimationLoop(() => {
  controls.update();
  renderer.render(scene, camera);
});
