import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Scene — transparent so the CSS gradient shows through
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(2, 2, 4);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setClearColor(0x000000, 0); // fully transparent clear
document.body.appendChild(renderer.domElement);

// Cube — sakura/magenta toon-ish material
const geometry = new THREE.BoxGeometry(2, 2, 2);
const material = new THREE.MeshPhongMaterial({
  color: 0xe040a0,      // hot sakura pink
  emissive: 0x6a0050,   // deep magenta glow
  specular: 0xff88ff,   // lavender highlights
  shininess: 120,
});
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

// Glowing cyan wireframe — classic anime energy outline
const wireframe = new THREE.LineSegments(
  new THREE.EdgesGeometry(geometry),
  new THREE.LineBasicMaterial({ color: 0x00ffee, opacity: 0.6, transparent: true })
);
cube.add(wireframe);

// Lights
const ambientLight = new THREE.AmbientLight(0x220033, 1.0); // dark purple ambient
scene.add(ambientLight);

const moonLight = new THREE.DirectionalLight(0xaaddff, 1.0); // cool blue moonlight
moonLight.position.set(-5, 8, 4);
scene.add(moonLight);

const sakuraPoint = new THREE.PointLight(0xff44cc, 1.5, 15); // pink glow
sakuraPoint.position.set(3, 2, 3);
scene.add(sakuraPoint);

const cyanPoint = new THREE.PointLight(0x00ffee, 0.8, 12); // teal accent
cyanPoint.position.set(-4, -2, -4);
scene.add(cyanPoint);

// OrbitControls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 2;
controls.maxDistance = 20;

// Resize handler
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  cube.rotation.y += 0.004;
  cube.rotation.x += 0.001;
  controls.update();
  renderer.render(scene, camera);
}

animate();
