import * as THREE from './assets/vendor/three/three.module.min.js';
import { OrbitControls } from './assets/vendor/three/OrbitControls.js';
import { GLTFLoader } from './assets/vendor/three/GLTFLoader.js';
import { DRACOLoader } from './assets/vendor/three/DRACOLoader.js';
import { RoomEnvironment } from './assets/vendor/three/RoomEnvironment.js';

const CAR_SPECS = {
  marea: {
    name: 'FIAT MAREA WEEKEND TURBO',
    subtitle: '2.0 20V 5 CILINDROS · STAGE GEARHEAD',
    file: 'assets/models/marea.glb',
    wheelbase: 2.54,
    track: 1.47,
    radius: 0.298,
    inset: 0.0,
    head: [0.494, 0.61, -1.947],
    tail: [0.62, 0.95, 2.05],
    defaultColor: '#b8bfc7',
    hasKit: true,
    defaultWheel: 'kit',
  },
  vectra: {
    name: 'CHEVROLET VECTRA B 2.2 16V',
    subtitle: 'CARACOL TURBO · PROJETO UBR-2001',
    file: 'assets/models/vectra.glb',
    wheelbase: 2.644,
    track: 1.481,
    radius: 0.304,
    inset: 0.0,
    head: [0.562, 0.586, -1.87],
    tail: [0.624, 0.808, 2.093],
    defaultColor: '#6f7782',
    hasKit: false,
    defaultWheel: 'kit',
  },
  gol: {
    name: 'VOLKSWAGEN GOL GTi G2',
    subtitle: 'AP 1.8 FORJADO · TURBO BOV HKS',
    file: 'assets/models/gol.glb',
    wheelbase: 2.468,
    track: 1.42,
    radius: 0.288,
    inset: 0.05,
    head: [0.472, 0.593, -1.92],
    tail: [0.65, 0.78, 1.72],
    defaultColor: '#9e171f',
    hasKit: false,
    defaultWheel: 'te37_bronze',
  },
  omega: {
    name: 'CHEVROLET OMEGA CD 4.1',
    subtitle: '6 EM LINHA TURBO · TRAÇÃO TRASEIRA',
    file: 'assets/models/omega.glb',
    wheelbase: 2.707,
    track: 1.511,
    radius: 0.308,
    inset: 0.0,
    head: [0.577, 0.617, -2.069],
    tail: [0.699, 0.751, 2.274],
    defaultColor: '#12151a',
    hasKit: false,
    defaultWheel: 'kit',
  },
  astra: {
    name: 'CHEVROLET ASTRA G 2.0 16V',
    subtitle: 'ESCAPE LATERAL · CARRO DO RATO',
    file: 'assets/models/astra.glb',
    wheelbase: 2.61,
    track: 1.493,
    radius: 0.304,
    inset: 0.0,
    head: [0.595, 0.657, -1.859],
    tail: [0.657, 0.821, 1.822],
    defaultColor: '#16284c',
    hasKit: false,
    defaultWheel: 'kit',
  },
  civic: {
    name: 'HONDA CIVIC EX 1.6 VTEC',
    subtitle: 'DOHC VTEC TURBO · 8.400 RPM',
    file: 'assets/models/civic.glb',
    wheelbase: 2.63,
    track: 1.431,
    radius: 0.292,
    inset: 0.0,
    head: [0.589, 0.602, -1.807],
    tail: [0.531, 0.809, 2.075],
    defaultColor: '#eab018',
    hasKit: false,
    defaultWheel: 'te37_bronze',
  },
};

const CAMERA_PRESETS = {
  hero: { pos: [-4.45, 1.52, -4.55], target: [0.0, 0.62, 0.05] },
  front: { pos: [-1.15, 1.08, -4.95], target: [0.0, 0.56, -0.25] },
  side: { pos: [-5.45, 1.15, 0.05], target: [0.0, 0.62, 0.0] },
  rear: { pos: [3.85, 1.48, 4.35], target: [0.0, 0.64, 0.15] },
};

const ENV_PRESETS = {
  night: {
    bg: 0x070a10,
    fog: 0x070a10,
    fogDensity: 0.036,
    envIntensity: 0.95,
    keyColor: 0xffb878,
    keyIntensity: 2.2,
    rimColor: 0x5c8dff,
    rimIntensity: 2.0,
    fillColor: 0x3b4e6b,
    fillIntensity: 0.72,
    floorColor: 0x0a0d13,
    floorRoughness: 0.22,
    exposure: 1.1,
  },
  dusk: {
    bg: 0x161924,
    fog: 0x1a1c28,
    fogDensity: 0.028,
    envIntensity: 1.12,
    keyColor: 0xff9d52,
    keyIntensity: 2.6,
    rimColor: 0x7aa2f7,
    rimIntensity: 1.8,
    fillColor: 0x7c8aa6,
    fillIntensity: 1.0,
    floorColor: 0x12151d,
    floorRoughness: 0.28,
    exposure: 1.12,
  },
  studio: {
    bg: 0x1c222c,
    fog: 0x1c222c,
    fogDensity: 0.02,
    envIntensity: 1.42,
    keyColor: 0xffffff,
    keyIntensity: 2.5,
    rimColor: 0xdbe7ff,
    rimIntensity: 1.7,
    fillColor: 0xc8d4e6,
    fillIntensity: 1.25,
    floorColor: 0x181d26,
    floorRoughness: 0.34,
    exposure: 1.06,
  },
};

function createAsphaltTextures() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#14171d';
  ctx.fillRect(0, 0, 512, 512);
  // Subtle wet asphalt micro-grain & puddles
  for (let i = 0; i < 16000; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const v = 14 + Math.floor(Math.random() * 24);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 4})`;
    ctx.fillRect(x, y, 2, 2);
  }
  const colorTex = new THREE.CanvasTexture(c);
  colorTex.wrapS = colorTex.wrapT = THREE.RepeatWrapping;
  colorTex.repeat.set(9, 9);

  const rc = document.createElement('canvas');
  rc.width = 512;
  rc.height = 512;
  const rctx = rc.getContext('2d');
  rctx.fillStyle = '#484848';
  rctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 24; i++) {
    const gx = Math.random() * 512;
    const gy = Math.random() * 512;
    const rad = 35 + Math.random() * 95;
    const g = rctx.createRadialGradient(gx, gy, 4, gx, gy, rad);
    g.addColorStop(0, 'rgba(18,18,18,0.85)');
    g.addColorStop(1, 'rgba(90,90,90,0)');
    rctx.fillStyle = g;
    rctx.beginPath();
    rctx.arc(gx, gy, rad, 0, Math.PI * 2);
    rctx.fill();
  }
  const roughTex = new THREE.CanvasTexture(rc);
  roughTex.wrapS = roughTex.wrapT = THREE.RepeatWrapping;
  roughTex.repeat.set(6, 6);

  return { colorTex, roughTex };
}

function createGlowDiscTexture(hexColor = '#ff7b24') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  g.addColorStop(0, hexColor);
  g.addColorStop(0.5, hexColor + '55');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

function createShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 256, 24, 128, 256, 220);
  g.addColorStop(0, 'rgba(0,0,0,0.92)');
  g.addColorStop(0.55, 'rgba(0,0,0,0.68)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.scale(0.58, 1);
  ctx.translate(92, 0);
  ctx.fillStyle = g;
  ctx.fillRect(-120, 0, 500, 512);
  ctx.restore();
  return new THREE.CanvasTexture(c);
}

class Oficina3D {
  constructor(rootEl) {
    this.root = rootEl;
    this.canvasWrap = rootEl.querySelector('#oficina3d-canvas-wrap');
    this.loadingEl = rootEl.querySelector('#oficina3d-loading');
    this.loadingText = rootEl.querySelector('#oficina3d-loading-text');
    this.titleEl = rootEl.querySelector('#oficina3d-car-title');
    this.subEl = rootEl.querySelector('#oficina3d-car-sub');

    this.state = {
      carId: 'marea',
      color: CAR_SPECS.marea.defaultColor,
      finish: 'metallic', // metallic | pearl | matte
      wheelStyle: 'kit', // original | kit | bbs | te37_bronze | te37_gunmetal
      kitEnabled: false,
      drop: 0.04, // 0.0 | 0.04 | 0.075
      lightsOn: true,
      neon: 'orange', // off | orange | blue | green | red
      env: 'night', // night | dusk | studio
      autoRotate: true,
    };

    this.cache = new Map();
    this.wheelCache = new Map();
    this.currentCarGroup = null;
    this.bodyGroup = null;
    this.wheelPivots = [];
    this.paintMats = [];
    this.headlightMats = [];
    this.taillightMats = [];
    this.extraLightObjects = [];
    this.targetDrop = this.state.drop;
    this.currentDrop = this.state.drop;
    this.camLerp = null;
    this.initialized = false;
    this.visible = true;
    this.loadSeq = 0;

    this.bindUI();
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    const w = this.canvasWrap.clientWidth || 960;
    const h = this.canvasWrap.clientHeight || 540;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.canvasWrap.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x070a10);
    this.scene.fog = new THREE.FogExp2(0x070a10, 0.042);

    // Rich procedural studio PBR reflections (zero external HDR needed)
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.92;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(37, w / h, 0.1, 80);
    this.camera.position.set(...CAMERA_PRESETS.hero.pos);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.set(...CAMERA_PRESETS.hero.target);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.enablePan = false;
    this.controls.minDistance = 2.6;
    this.controls.maxDistance = 8.2;
    this.controls.minPolarAngle = 0.22;
    this.controls.maxPolarAngle = Math.PI * 0.485;
    this.controls.autoRotate = this.state.autoRotate;
    this.controls.autoRotateSpeed = 0.72;
    this.controls.addEventListener('start', () => {
      this.camLerp = null;
    });

    this.setupStage();

    // GLTF + local Draco loader
    this.draco = new DRACOLoader();
    this.draco.setDecoderPath('./assets/vendor/three/draco/');
    this.loader = new GLTFLoader();
    this.loader.setDRACOLoader(this.draco);

    window.addEventListener('resize', () => this.onResize());
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => this.onResize()).observe(this.canvasWrap);
    }

    // Pause render loop when scrolled completely away
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(
        (entries) => {
          this.visible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.01 }
      ).observe(this.root);
    }

    this.applyEnv(this.state.env);
    this.loadCar(this.state.carId);
    this.animate();
  }

  setupStage() {
    const { colorTex, roughTex } = createAsphaltTextures();

    // Wet reflective motorsport showroom floor
    this.floorMat = new THREE.MeshStandardMaterial({
      color: 0x0a0d13,
      map: colorTex,
      roughnessMap: roughTex,
      roughness: 0.16,
      metalness: 0.42,
    });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(28, 64), this.floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Subtle circular turntable ring + accent line
    const ringGeo = new THREE.RingGeometry(2.72, 2.77, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf36c1d,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    });
    this.ringMesh = new THREE.Mesh(ringGeo, ringMat);
    this.ringMesh.rotation.x = -Math.PI / 2;
    this.ringMesh.position.y = 0.004;
    this.scene.add(this.ringMesh);

    const outerRing = new THREE.Mesh(
      new THREE.RingGeometry(3.35, 3.365, 96),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12, side: THREE.DoubleSide })
    );
    outerRing.rotation.x = -Math.PI / 2;
    outerRing.position.y = 0.003;
    this.scene.add(outerRing);

    // Contact shadow plane right under car
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.65, 5.2),
      new THREE.MeshBasicMaterial({
        map: createShadowTexture(),
        transparent: true,
        depthWrite: false,
        opacity: 0.88,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.005;
    this.scene.add(shadowPlane);

    // Underbody neon glow disc + PointLight
    this.neonPlaneMat = new THREE.MeshBasicMaterial({
      map: createGlowDiscTexture('#ff6a14'),
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.neonPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.55, 4.9), this.neonPlaneMat);
    this.neonPlane.rotation.x = -Math.PI / 2;
    this.neonPlane.position.y = 0.009;
    this.scene.add(this.neonPlane);

    this.neonLight = new THREE.PointLight(0xff6a14, 2.2, 4.8, 1.8);
    this.neonLight.position.set(0, 0.22, 0);
    this.scene.add(this.neonLight);

    // Overhead pit-lane light bars (reflected in the clearcoat!)
    const barGeo = new THREE.BoxGeometry(0.16, 0.04, 4.8);
    const barMat = new THREE.MeshBasicMaterial({ color: 0xffe4c2 });
    [-2.4, 2.4].forEach((x) => {
      const bar = new THREE.Mesh(barGeo, barMat);
      bar.position.set(x, 4.2, 0);
      this.scene.add(bar);
    });

    // Three-point dramatic automotive lights
    this.keyLight = new THREE.DirectionalLight(0xffb36b, 2.4);
    this.keyLight.position.set(-5.2, 6.8, -4.5);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(1024, 1024);
    this.keyLight.shadow.camera.near = 1;
    this.keyLight.shadow.camera.far = 22;
    this.keyLight.shadow.camera.left = -4;
    this.keyLight.shadow.camera.right = 4;
    this.keyLight.shadow.camera.top = 4;
    this.keyLight.shadow.camera.bottom = -4;
    this.keyLight.shadow.bias = -0.0004;
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight(0x5c8dff, 2.1);
    this.rimLight.position.set(5.5, 4.2, 5.0);
    this.scene.add(this.rimLight);

    this.fillLight = new THREE.HemisphereLight(0x4f6482, 0x0b0e14, 0.75);
    this.scene.add(this.fillLight);
  }

  async getGltf(url) {
    if (this.cache.has(url)) return this.cache.get(url);
    const gltf = await this.loader.loadAsync(url);
    this.cache.set(url, gltf);
    return gltf;
  }

  async getExtraWheel(style) {
    const file = style === 'bbs' ? 'assets/models/wheel_bbs.glb' : 'assets/models/wheel_te37.glb';
    if (!this.wheelCache.has(file)) {
      const gltf = await this.loader.loadAsync(file);
      this.wheelCache.set(file, gltf.scene);
    }
    const clone = this.wheelCache.get(file).clone(true);
    clone.traverse((child) => {
      if (!child.isMesh) return;
      child.castShadow = true;
      child.receiveShadow = true;
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      const newMats = mats.map((m) => {
        const cm = m.clone();
        const n = (cm.name || '').toLowerCase();
        if (style === 'te37_bronze') {
          if (n.includes('liga') || n.includes('wheel')) {
            cm.color = new THREE.Color('#9a6d36');
            cm.metalness = 0.82;
            cm.roughness = 0.25;
          }
        } else if (style === 'te37_gunmetal') {
          if (n.includes('liga') || n.includes('wheel')) {
            cm.color = new THREE.Color('#343944');
            cm.metalness = 0.85;
            cm.roughness = 0.24;
          }
        }
        return cm;
      });
      child.material = Array.isArray(child.material) ? newMats : newMats[0];
    });
    return clone;
  }

  upgradeMaterials(root) {
    root.traverse((obj) => {
      if (!obj.isMesh) return;
      obj.castShadow = true;
      obj.receiveShadow = true;
      const srcMats = Array.isArray(obj.material) ? obj.material : [obj.material];
      const outMats = srcMats.map((raw) => {
        if (!raw) return raw;
        const name = (raw.name || '').toLowerCase();

        if (name === 'pintura' || name === 'pintura_tex') {
          const phys = new THREE.MeshPhysicalMaterial({
            name: raw.name,
            color: new THREE.Color(this.state.color),
            map: name === 'pintura_tex' ? raw.map : null,
            metalness: 0.55,
            roughness: 0.16,
            clearcoat: 1.0,
            clearcoatRoughness: 0.05,
            reflectivity: 1.0,
          });
          this.paintMats.push(phys);
          return phys;
        }

        if (name === 'vidro' || name === 'teto') {
          return new THREE.MeshPhysicalMaterial({
            name: raw.name,
            color: new THREE.Color(0x090d12),
            transparent: true,
            opacity: 0.84,
            metalness: 0.05,
            roughness: 0.04,
            clearcoat: 1.0,
            clearcoatRoughness: 0.02,
          });
        }

        if (name === 'lente' || name === 'seta') {
          return new THREE.MeshPhysicalMaterial({
            name: raw.name,
            color: name === 'seta' ? (raw.color ? raw.color.clone() : new THREE.Color(0xff9922)) : new THREE.Color(0xeef5ff),
            transparent: true,
            opacity: name === 'lente' ? 0.22 : 0.72,
            roughness: 0.05,
            metalness: 0.05,
            clearcoat: 1.0,
          });
        }

        if (name === 'lampada') {
          const m = raw.clone();
          m.emissive = new THREE.Color(0xfff1d0);
          m.emissiveIntensity = this.state.lightsOn ? 5.5 : 0.0;
          this.headlightMats.push(m);
          return m;
        }

        if (name === 'lanterna') {
          const m = raw.clone();
          m.roughness = 0.1;
          m.emissive = new THREE.Color(0xff140a);
          m.emissiveIntensity = this.state.lightsOn ? 3.2 : 0.0;
          this.taillightMats.push(m);
          return m;
        }

        if (name === 'liga' || name === 'liga_kit' || name === 'refletor' || name === 'cromado' || name === 'aluminio') {
          const m = raw.clone();
          m.metalness = Math.max(m.metalness ?? 0, 0.85);
          m.roughness = Math.min(m.roughness ?? 0.35, 0.26);
          return m;
        }

        if (name === 'pneu' || name === 'pneu.001') {
          const m = raw.clone();
          m.color = new THREE.Color(0x16181c);
          m.roughness = 0.72;
          m.metalness = 0.04;
          return m;
        }

        return raw.clone();
      });
      obj.material = Array.isArray(obj.material) ? outMats : outMats[0];
    });
  }

  async loadCar(carId, keepColor = false) {
    const seq = ++this.loadSeq;
    const spec = CAR_SPECS[carId] || CAR_SPECS.marea;
    this.state.carId = carId;
    if (!keepColor) {
      this.state.color = spec.defaultColor;
      this.state.wheelStyle = spec.defaultWheel;
      this.syncActiveButtons();
    }

    this.titleEl.textContent = spec.name;
    this.subEl.textContent = spec.subtitle;
    this.loadingText.textContent = `Carregando ${spec.name}...`;
    this.loadingEl.hidden = false;

    try {
      const gltf = await this.getGltf(spec.file);
      if (seq !== this.loadSeq) return;
      await this.assembleCar(gltf.scene, spec);
      if (seq !== this.loadSeq) return;
      this.loadingEl.hidden = true;
    } catch (err) {
      console.error('Oficina 3D erro:', err);
      this.loadingText.textContent = 'Erro ao carregar modelo 3D.';
    }
  }

  async assembleCar(srcScene, spec) {
    if (this.currentCarGroup) {
      this.scene.remove(this.currentCarGroup);
    }

    const carGroup = new THREE.Group();
    const bodyGroup = new THREE.Group();
    carGroup.add(bodyGroup);

    this.paintMats = [];
    this.headlightMats = [];
    this.taillightMats = [];
    this.wheelPivots = [];
    this.extraLightObjects = [];

    const clone = srcScene.clone(true);
    const findNode = (name) => clone.getObjectByName(name);

    const shell = findNode('Carroceria');
    const kitNode = findNode('Kit');
    const origNode = findNode('Original');
    const rodaOrig = findNode('Roda');
    const rodaKit = findNode('RodaKit');

    if (shell) {
      bodyGroup.add(shell);
    }
    if (kitNode) {
      kitNode.visible = this.state.kitEnabled;
      bodyGroup.add(kitNode);
      this.kitNode = kitNode;
    } else {
      this.kitNode = null;
    }
    if (origNode) {
      origNode.visible = !this.state.kitEnabled;
      bodyGroup.add(origNode);
      this.origNode = origNode;
    } else {
      this.origNode = null;
    }

    this.upgradeMaterials(bodyGroup);
    this.applyPaint();

    // Determine wheel source mesh
    let wheelTemplate = null;
    let isExternalWheel = false;
    if (this.state.wheelStyle === 'bbs' || this.state.wheelStyle === 'te37_bronze' || this.state.wheelStyle === 'te37_gunmetal') {
      wheelTemplate = await this.getExtraWheel(this.state.wheelStyle);
      isExternalWheel = true;
    } else if (this.state.wheelStyle === 'kit' && rodaKit) {
      wheelTemplate = rodaKit.clone(true);
      this.upgradeMaterials(wheelTemplate);
    } else if (rodaOrig) {
      wheelTemplate = rodaOrig.clone(true);
      this.upgradeMaterials(wheelTemplate);
    } else if (rodaKit) {
      wheelTemplate = rodaKit.clone(true);
      this.upgradeMaterials(wheelTemplate);
    }

    // Measure wheel template radius so every wheel matches spec.radius accurately
    let wheelScale = 1.0;
    if (wheelTemplate) {
      wheelTemplate.position.set(0, 0, 0);
      wheelTemplate.rotation.set(0, 0, 0);
      wheelTemplate.scale.set(1, 1, 1);
      const box = new THREE.Box3().setFromObject(wheelTemplate);
      const size = new THREE.Vector3();
      box.getSize(size);
      const srcRadius = Math.max(size.y, size.z) * 0.5;
      if (srcRadius > 0.05) {
        wheelScale = (spec.radius / srcRadius) * (isExternalWheel ? 1.02 : 1.0);
      }
    }

    // Mount 4 wheels using exact game coordinates (plus Cubo0..3 & Freio* when present)
    for (let i = 0; i < 4; i++) {
      const front = i < 2;
      const side = i % 2 === 0 ? -1 : 1; // -1 = left, +1 = right
      const mountX = side * spec.track * 0.5;
      const mountZ = (front ? -0.5 : 0.5) * spec.wheelbase;

      const hub = findNode(`Cubo${i}`);
      const xPos = hub ? hub.position.x : mountX;
      const zPos = hub ? hub.position.z : mountZ;

      const pivot = new THREE.Group();
      pivot.userData = { side, baseX: xPos, front };
      pivot.position.set(xPos - side * (spec.inset + this.state.drop * 0.45), spec.radius, zPos);

      if (wheelTemplate) {
        const wCopy = wheelTemplate.clone(true);
        wCopy.position.set(0, 0, 0);
        wCopy.scale.setScalar(wheelScale);
        if (side < 0) wCopy.rotation.y = Math.PI;
        pivot.add(wCopy);
      }

      const brakeName = `Freio${front ? 'Diant' : 'Tras'}${side > 0 ? 'Dir' : 'Esq'}`;
      const brake = findNode(brakeName);
      if (brake) {
        brake.position.set(0, 0, 0);
        this.upgradeMaterials(brake);
        pivot.add(brake);
      }

      // Slightly turn front wheels for aggressive showroom stance
      if (front) {
        pivot.rotation.y = 0.24;
      }

      carGroup.add(pivot);
      this.wheelPivots.push(pivot);
    }

    // Real headlight spotlights + volumetric cones + taillight red glow attached to bodyGroup
    const [hx, hy, hz] = spec.head;
    const [tx, ty, tz] = spec.tail;

    [-1, 1].forEach((side) => {
      // Headlight projector (balanced so floor reflections never blow out)
      const spot = new THREE.SpotLight(0xfff1d6, this.state.lightsOn ? 5.5 : 0, 12, Math.PI * 0.22, 0.75, 1.8);
      spot.position.set(side * hx, hy, hz - 0.04);
      spot.target.position.set(side * (hx + 0.35), 0.02, hz - 7.5);
      bodyGroup.add(spot);
      bodyGroup.add(spot.target);

      // Soft headlight halo bulb
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: createGlowDiscTexture('#fff2cc'),
          transparent: true,
          opacity: this.state.lightsOn ? 0.55 : 0.0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      halo.position.set(side * hx, hy, hz - 0.03);
      halo.scale.set(0.38, 0.24, 1);
      bodyGroup.add(halo);

      // Red taillight point light + subtle halo
      const tailLight = new THREE.PointLight(0xff1e0e, this.state.lightsOn ? 1.1 : 0, 2.2, 2.2);
      tailLight.position.set(side * tx, ty, tz + 0.08);
      bodyGroup.add(tailLight);

      const tailHalo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: createGlowDiscTexture('#ff1808'),
          transparent: true,
          opacity: this.state.lightsOn ? 0.45 : 0.0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      tailHalo.position.set(side * tx, ty, tz + 0.05);
      tailHalo.scale.set(0.32, 0.2, 1);
      bodyGroup.add(tailHalo);

      this.extraLightObjects.push({ spot, halo, tailLight, tailHalo });
    });

    bodyGroup.position.y = -this.state.drop;
    this.bodyGroup = bodyGroup;
    this.currentCarGroup = carGroup;
    this.scene.add(carGroup);
    this.applyNeon(this.state.neon);
  }

  applyPaint() {
    const col = new THREE.Color(this.state.color);
    const finish = this.state.finish;
    this.paintMats.forEach((m) => {
      m.color.copy(col);
      if (finish === 'matte') {
        m.metalness = 0.18;
        m.roughness = 0.48;
        m.clearcoat = 0.0;
        m.iridescence = 0.0;
      } else if (finish === 'pearl') {
        m.metalness = 0.68;
        m.roughness = 0.13;
        m.clearcoat = 1.0;
        m.clearcoatRoughness = 0.04;
        m.iridescence = 0.65;
        m.iridescenceIOR = 1.4;
      } else {
        m.metalness = 0.56;
        m.roughness = 0.16;
        m.clearcoat = 1.0;
        m.clearcoatRoughness = 0.05;
        m.iridescence = 0.0;
      }
      m.needsUpdate = true;
    });
  }

  applyLights(on) {
    this.state.lightsOn = on;
    this.headlightMats.forEach((m) => {
      m.emissiveIntensity = on ? 5.5 : 0.0;
    });
    this.taillightMats.forEach((m) => {
      m.emissiveIntensity = on ? 3.2 : 0.0;
    });
    this.extraLightObjects.forEach(({ spot, halo, tailLight, tailHalo }) => {
      spot.intensity = on ? 5.5 : 0;
      halo.material.opacity = on ? 0.55 : 0;
      tailLight.intensity = on ? 1.1 : 0;
      tailHalo.material.opacity = on ? 0.45 : 0;
    });
  }

  applyNeon(mode) {
    this.state.neon = mode;
    const colors = {
      off: null,
      orange: '#ff6a14',
      blue: '#1e8cff',
      green: '#22e66b',
      red: '#ff1f2d',
    };
    const hex = colors[mode];
    if (!hex) {
      this.neonPlane.visible = false;
      this.neonLight.intensity = 0;
      return;
    }
    this.neonPlane.visible = true;
    this.neonPlaneMat.map = createGlowDiscTexture(hex);
    this.neonPlaneMat.needsUpdate = true;
    this.neonLight.color.set(hex);
    this.neonLight.intensity = this.state.env === 'studio' ? 1.2 : 2.8;
  }

  applyEnv(mode) {
    this.state.env = mode;
    const p = ENV_PRESETS[mode] || ENV_PRESETS.night;
    this.scene.background.setHex(p.bg);
    this.scene.fog.color.setHex(p.fog);
    this.scene.fog.density = p.fogDensity;
    this.scene.environmentIntensity = p.envIntensity;
    this.keyLight.color.setHex(p.keyColor);
    this.keyLight.intensity = p.keyIntensity;
    this.rimLight.color.setHex(p.rimColor);
    this.rimLight.intensity = p.rimIntensity;
    this.fillLight.color.setHex(p.fillColor);
    this.fillLight.intensity = p.fillIntensity;
    this.floorMat.color.setHex(p.floorColor);
    this.floorMat.roughness = p.floorRoughness;
    this.renderer.toneMappingExposure = p.exposure;
    this.applyNeon(this.state.neon);
  }

  moveCamera(presetKey) {
    const p = CAMERA_PRESETS[presetKey];
    if (!p) return;
    this.camLerp = {
      pos: new THREE.Vector3(...p.pos),
      target: new THREE.Vector3(...p.target),
    };
  }

  bindUI() {
    // Car model tabs
    this.root.querySelectorAll('[data-3d-car]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset['3dCar'];
        this.init();
        this.loadCar(id, false);
      });
    });

    // Paint swatches
    this.root.querySelectorAll('[data-3d-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.state.color = btn.dataset['3dColor'];
        this.applyPaint();
        this.syncActiveButtons();
      });
    });

    // Paint finish
    this.root.querySelectorAll('[data-3d-finish]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.state.finish = btn.dataset['3dFinish'];
        this.applyPaint();
        this.syncActiveButtons();
      });
    });

    // Wheels
    this.root.querySelectorAll('[data-3d-wheel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.state.wheelStyle = btn.dataset['3dWheel'];
        this.syncActiveButtons();
        this.loadCar(this.state.carId, true);
      });
    });

    // Kit toggle (Preparado vs Original)
    this.root.querySelectorAll('[data-3d-kit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.state.kitEnabled = btn.dataset['3dKit'] === 'on';
        if (this.kitNode) this.kitNode.visible = this.state.kitEnabled;
        if (this.origNode) this.origNode.visible = !this.state.kitEnabled;
        this.syncActiveButtons();
      });
    });

    // Suspension drop
    this.root.querySelectorAll('[data-3d-drop]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.state.drop = parseFloat(btn.dataset['3dDrop']);
        this.targetDrop = this.state.drop;
        this.syncActiveButtons();
      });
    });

    // Headlights
    const lightsBtn = this.root.querySelector('#oficina3d-lights-btn');
    if (lightsBtn) {
      lightsBtn.addEventListener('click', () => {
        this.applyLights(!this.state.lightsOn);
        this.syncActiveButtons();
      });
    }

    // Auto-rotate
    const spinBtn = this.root.querySelector('#oficina3d-spin-btn');
    if (spinBtn) {
      spinBtn.addEventListener('click', () => {
        this.state.autoRotate = !this.state.autoRotate;
        if (this.controls) this.controls.autoRotate = this.state.autoRotate;
        this.syncActiveButtons();
      });
    }

    // Neon
    this.root.querySelectorAll('[data-3d-neon]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.applyNeon(btn.dataset['3dNeon']);
        this.syncActiveButtons();
      });
    });

    // Environment
    this.root.querySelectorAll('[data-3d-env]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.applyEnv(btn.dataset['3dEnv']);
        this.syncActiveButtons();
      });
    });

    // Camera presets
    this.root.querySelectorAll('[data-3d-cam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.moveCamera(btn.dataset['3dCam']);
        this.root.querySelectorAll('[data-3d-cam]').forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    });

    this.syncActiveButtons();
  }

  syncActiveButtons() {
    this.root.querySelectorAll('[data-3d-car]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset['3dCar'] === this.state.carId);
    });
    this.root.querySelectorAll('[data-3d-color]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset['3dColor'].toLowerCase() === this.state.color.toLowerCase());
    });
    this.root.querySelectorAll('[data-3d-finish]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset['3dFinish'] === this.state.finish);
    });
    this.root.querySelectorAll('[data-3d-wheel]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset['3dWheel'] === this.state.wheelStyle);
    });
    this.root.querySelectorAll('[data-3d-kit]').forEach((b) => {
      b.classList.toggle('is-active', (b.dataset['3dKit'] === 'on') === this.state.kitEnabled);
    });
    this.root.querySelectorAll('[data-3d-drop]').forEach((b) => {
      b.classList.toggle('is-active', Math.abs(parseFloat(b.dataset['3dDrop']) - this.state.drop) < 0.005);
    });
    this.root.querySelectorAll('[data-3d-neon]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset['3dNeon'] === this.state.neon);
    });
    this.root.querySelectorAll('[data-3d-env]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset['3dEnv'] === this.state.env);
    });
    const lightsBtn = this.root.querySelector('#oficina3d-lights-btn');
    if (lightsBtn) {
      lightsBtn.classList.toggle('is-active', this.state.lightsOn);
      lightsBtn.textContent = this.state.lightsOn ? 'FARÓIS: LIGADOS' : 'FARÓIS: DESLIGADOS';
    }
    const spinBtn = this.root.querySelector('#oficina3d-spin-btn');
    if (spinBtn) {
      spinBtn.classList.toggle('is-active', this.state.autoRotate);
      spinBtn.textContent = this.state.autoRotate ? 'GIRO 360°: ON' : 'GIRO 360°: OFF';
    }
  }

  onResize() {
    if (!this.renderer || !this.camera) return;
    const w = this.canvasWrap.clientWidth;
    const h = this.canvasWrap.clientHeight;
    if (w < 10 || h < 10) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    if (!this.visible) return;

    // Smooth coilover suspension drop animation
    if (this.bodyGroup && Math.abs(this.currentDrop - this.targetDrop) > 0.0004) {
      this.currentDrop += (this.targetDrop - this.currentDrop) * 0.12;
      this.bodyGroup.position.y = -this.currentDrop;
      const spec = CAR_SPECS[this.state.carId];
      this.wheelPivots.forEach((p) => {
        p.position.x = p.userData.baseX - p.userData.side * (spec.inset + this.currentDrop * 0.45);
      });
    }

    // Smooth camera preset transition
    if (this.camLerp) {
      this.camera.position.lerp(this.camLerp.pos, 0.09);
      this.controls.target.lerp(this.camLerp.target, 0.09);
      if (this.camera.position.distanceTo(this.camLerp.pos) < 0.03) {
        this.camLerp = null;
      }
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }
}

// Lazy mount when #oficina-3d enters viewport or is invoked from catalog/navbar
const sectionEl = document.getElementById('oficina-3d');
if (sectionEl) {
  const oficina = new Oficina3D(sectionEl);

  window.openOficina3D = (carId) => {
    sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    oficina.init();
    if (carId && CAR_SPECS[carId]) {
      oficina.loadCar(carId, false);
    }
  };

  if ('IntersectionObserver' in window) {
    const bootObs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          oficina.init();
          bootObs.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    bootObs.observe(sectionEl);
  } else {
    oficina.init();
  }
}
