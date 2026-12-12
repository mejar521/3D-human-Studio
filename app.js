import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const photoInput = document.querySelector('#photoInput');
const photoList = document.querySelector('#photoList');
const statusEl = document.querySelector('#status');
const viewer = document.querySelector('#viewer');
const viewerEmpty = document.querySelector('#viewerEmpty');
const demoBtn = document.querySelector('#demoBtn');
const downloadBtn = document.querySelector('#downloadBtn');
const generateBtn = document.querySelector('#generateBtn');
let selectedFiles = [];
let renderer, scene, camera, controls, currentModel;

photoInput.addEventListener('change', () => {
  selectedFiles = [...photoInput.files].filter(f => ['image/jpeg','image/png','image/webp'].includes(f.type));
  photoList.innerHTML = '';
  if (!selectedFiles.length) {
    photoList.innerHTML = '<p class="muted small">No supported photos selected.</p>';
    return;
  }
  selectedFiles.forEach(file => {
    const img = document.createElement('img');
    img.className = 'thumb';
    img.alt = 'Selected reference photo preview';
    img.src = URL.createObjectURL(file);
    photoList.appendChild(img);
  });
  statusEl.textContent = `${selectedFiles.length} reference photo(s) selected locally. They have not been uploaded.`;
});

generateBtn.addEventListener('click', () => {
  if (!selectedFiles.length) {
    statusEl.textContent = 'Please choose at least one reference photo first, or load the demo model.';
    return;
  }
  statusEl.textContent = 'Prototype ready: photo preview is available. AI reconstruction is not connected yet.';
});

function initViewer() {
  if (renderer) return;
  scene = new THREE.Scene();
  scene.background = new THREE.Color('#10182b');
  camera = new THREE.PerspectiveCamera(38, viewer.clientWidth / viewer.clientHeight, 0.1, 100);
  camera.position.set(3.5, 2.5, 5.5);
  renderer = new THREE.WebGLRenderer({antialias:true, alpha:false});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(viewer.clientWidth, viewer.clientHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  viewer.appendChild(renderer.domElement);
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x536080, 2));
  const key = new THREE.DirectionalLight(0xffffff, 2.5); key.position.set(4,6,5); scene.add(key);
  const floor = new THREE.GridHelper(8, 16, 0x536080, 0x29344c); floor.position.y = -1.15; scene.add(floor);
  const animate = () => { requestAnimationFrame(animate); controls.update(); renderer.render(scene,camera); };
  animate();
  new ResizeObserver(() => {
    if (!renderer) return;
    camera.aspect = viewer.clientWidth / viewer.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(viewer.clientWidth, viewer.clientHeight);
  }).observe(viewer);
}

function clearModel() {
  if (currentModel) { scene.remove(currentModel); currentModel = null; }
}

demoBtn.addEventListener('click', async () => {
  initViewer(); clearModel();
  statusEl.textContent = 'Loading demo GLB…';
  try {
    const gltf = await new GLTFLoader().loadAsync('./assets/demo-human.glb');
    currentModel = gltf.scene;
    scene.add(currentModel);
    const box = new THREE.Box3().setFromObject(currentModel);
    const center = box.getCenter(new THREE.Vector3());
    currentModel.position.sub(center);
    controls.target.set(0,0,0);
    viewerEmpty?.remove();
    downloadBtn.disabled = false;
    statusEl.textContent = 'Demo model loaded. Drag to rotate; pinch or scroll to zoom.';
  } catch (e) {
    statusEl.textContent = 'Could not load demo GLB. Check that assets/demo-human.glb exists.';
    console.error(e);
  }
});

downloadBtn.addEventListener('click', () => {
  const a = document.createElement('a');
  a.href = './assets/demo-human.glb';
  a.download = '3d-human-studio-demo.glb';
  a.click();
});
