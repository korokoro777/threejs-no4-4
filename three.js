import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { OBJLoader } from "three/addons/loaders/OBJLoader.js";

const scene = new THREE.Scene();
const renderer = new THREE.WebGLRenderer({ antialias: true });
document.body.appendChild(renderer.domElement);
renderer.setClearColor(0xffffff, 1);
const cameraPole = new THREE.Object3D();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 1;
cameraPole.add(camera);
const controls = new OrbitControls(camera, renderer.domElement);
scene.add(cameraPole);
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(0, 1, 6);
cameraPole.add(light);
//プログレスバー
const container = document.querySelector(".container");
const progressBar = document.querySelector("#progressbar");
const text = document.querySelector(".text");
//マテリアル
const material = new THREE.MeshLambertMaterial({ color: 0x5c3a21 });
const objLoader = new OBJLoader();
objLoader.load(
  "pinecone.obj",
  (object) => {
    object.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material = material;
        //   child.geometry.computeFaceNormals();
        child.geometry.computeVertexNormals();
      }
    });
    object.rotation.x = -0.3;
    object.scale.set(2, 2, 2);
    // プログレスバーを非表示にする
    container.style.display = "none";
    scene.add(object);
  },
  // ロード中に実行されるコールバック関数
  (xhr) => {
    progressBar.value = (xhr.loaded / xhr.total) * 100;
    text.textContent = (xhr.loaded / xhr.total) * 100 + "%";
    // console.log(xhr.loaded / xhr.total)
  },
  // エラー時に実行されるコールバック関数
  (error) => {
    console.log(error);
  }
);

init();
renderer.setAnimationLoop(animate);
window.addEventListener("resize", init);
function animate() {
  cameraPole.rotation.y += 0.01;
  renderer.render(scene, camera);
}
function init() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  resizeRendererToDisplaySize(renderer);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
function resizeRendererToDisplaySize(renderer) {
  const canvas = renderer.domElement;
  const pixelRatio = window.devicePixelRatio;
  const width = (canvas.clientWidth * pixelRatio) | 0;
  const height = (canvas.clientHeight * pixelRatio) | 0;
  const needResize = canvas.width !== width || canvas.height !== height;
  if (needResize) {
    renderer.setSize(width, height, false);
  }
  return needResize;
}
