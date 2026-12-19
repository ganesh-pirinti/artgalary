import * as THREE from 'three';
import { ArtworkItem, FrameStyle } from '../data/artwork';
import {
  createCanvasWeaveBump,
  createContactShadowTexture,
  createLimestoneTextures,
  createPlaqueTexture,
  createSoftGlowTexture,
  createWalnutTexture,
} from './proceduralTextures';

export interface MuseumSceneOptions {
  container: HTMLElement;
  artworks: ArtworkItem[];
  reducedMotion: boolean;
  onProgressReady?: (loaded: number, total: number) => void;
  onSelectArtwork?: (artwork: ArtworkItem) => void;
  onHoverArtwork?: (artwork: ArtworkItem | null, x: number, y: number) => void;
  onError?: () => void;
}

interface CameraKeyframe {
  t: number;
  pos: [number, number, number];
  yawDeg: number; // + = RIGHT (+X wall), 0 = STRAIGHT FORWARD (-Z), - = LEFT (-X wall)
}

// Synchronized walk-and-look keyframes: body glides smoothly forward down the gallery while
// the head naturally turns RIGHT -> STRAIGHT FORWARD -> LEFT -> STRAIGHT FORWARD in every hall.
const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  // Room I — Featured Hall (approach Work 01, turn right for Work 02, return forward past monolith)
  { t: 0.0, pos: [0.0, 1.92, 9.6], yawDeg: 0 },
  { t: 0.08, pos: [0.0, 2.02, 5.1], yawDeg: 0 },
  { t: 0.13, pos: [-0.08, 2.08, 1.65], yawDeg: 0 },
  { t: 0.19, pos: [2.25, 2.08, 1.0], yawDeg: 64 },
  { t: 0.24, pos: [4.35, 2.08, -4.4], yawDeg: 0 },

  // Room II — Sacred & Devotional
  { t: 0.27, pos: [0.0, 2.08, -6.9], yawDeg: 0 },
  { t: 0.31, pos: [-0.95, 2.08, -7.8], yawDeg: 60 },
  { t: 0.36, pos: [0.0, 2.08, -9.0], yawDeg: 0 },
  { t: 0.41, pos: [1.65, 2.08, -9.4], yawDeg: -75 },
  { t: 0.47, pos: [0.0, 2.08, -18.8], yawDeg: 0 },

  // Room III — Portraiture
  { t: 0.50, pos: [0.0, 2.08, -20.8], yawDeg: 0 },
  { t: 0.54, pos: [-0.95, 2.08, -22.2], yawDeg: 60 },
  { t: 0.59, pos: [0.0, 2.08, -22.6], yawDeg: 0 },
  { t: 0.64, pos: [1.65, 2.08, -23.0], yawDeg: -75 },
  { t: 0.68, pos: [0.0, 2.08, -33.0], yawDeg: 0 },

  // Room IV — Botanicals & Form
  { t: 0.72, pos: [-0.95, 2.08, -36.0], yawDeg: 60 },
  { t: 0.76, pos: [0.0, 2.08, -37.0], yawDeg: 0 },
  { t: 0.80, pos: [1.65, 2.08, -37.5], yawDeg: -75 },
  { t: 0.84, pos: [0.0, 2.08, -45.2], yawDeg: 0 },

  // Room V — Studies & Narrative (closing hold centered on final green wall Work 25)
  { t: 0.875, pos: [-0.95, 2.08, -47.2], yawDeg: 60 },
  { t: 0.91, pos: [0.0, 2.08, -47.8], yawDeg: 0 },
  { t: 0.94, pos: [1.65, 2.08, -48.3], yawDeg: -74 },
  { t: 0.975, pos: [0.0, 2.22, -53.2], yawDeg: 0 },
  { t: 1.0, pos: [0.0, 2.22, -53.2], yawDeg: 0 },
];

function smoothStepEase(x: number): number {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
}

// Preserve a consistent ~68° horizontal field of view on narrower/square desktop panes and mobile
function computeResponsiveFov(aspect: number): number {
  if (aspect >= 1.6) return 46;
  const targetHalfHRad = THREE.MathUtils.degToRad(34.2);
  const vFovDeg = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(targetHalfHRad) / Math.max(aspect, 0.4)));
  return THREE.MathUtils.clamp(vFovDeg, 46, 68);
}

export class MuseumGalleryScene {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private spotLight!: THREE.SpotLight;
  private dustPoints?: THREE.Points;
  private dustPositions?: Float32Array;
  private interactiveMeshes: THREE.Mesh[] = [];
  private meshToArtwork = new Map<THREE.Object3D, ArtworkItem>();
  private raycaster = new THREE.Raycaster();
  private pointerNDC = new THREE.Vector2(-10, -10);
  private pointerDownPos = { x: 0, y: 0 };

  private frameId: number | null = null;
  private disposed = false;
  private reducedMotion: boolean;
  private onSelectArtwork?: (artwork: ArtworkItem) => void;
  private onHoverArtwork?: (artwork: ArtworkItem | null, x: number, y: number) => void;

  private targetProgress = 0;
  private smoothPos = new THREE.Vector3(0.0, 1.92, 9.6);
  private smoothYawRad = 0;
  private lastFrameTime = performance.now();
  private lookTargetVec = new THREE.Vector3();
  private smoothParallaxX = 0;
  private smoothParallaxY = 0;
  private rawParallaxX = 0;
  private rawParallaxY = 0;
  private hoveredId: string | null = null;

  private disposables: Array<{ dispose: () => void }> = [];

  constructor(options: MuseumSceneOptions) {
    this.container = options.container;
    this.reducedMotion = options.reducedMotion;
    this.onSelectArtwork = options.onSelectArtwork;
    this.onHoverArtwork = options.onHoverArtwork;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#1f2420');
    this.scene.fog = new THREE.Fog('#232824', 18, 42);

    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    const aspect = width / height;
    this.camera = new THREE.PerspectiveCamera(computeResponsiveFov(aspect), aspect, 0.1, 75);
    this.camera.rotation.order = 'YXZ';
    this.camera.up.set(0, 1, 0);
    this.camera.position.set(...CAMERA_KEYFRAMES[0].pos);
    this.camera.lookAt(0, 2.12, -3.5);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    const isNarrow = width <= 768;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isNarrow ? 1.5 : 2));
    this.renderer.setSize(width, height);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.container.appendChild(this.renderer.domElement);

    this.buildArchitecture();
    this.buildLighting();
    this.buildArtworks(options.artworks, options.onProgressReady, options.onError);

    if (!this.reducedMotion) {
      this.buildAmbientMotes();
    }

    window.addEventListener('resize', this.handleResize);
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true });
    this.renderer.domElement.addEventListener('pointerdown', this.handlePointerDown);
    this.renderer.domElement.addEventListener('pointerup', this.handlePointerUp);

    this.animate();
  }

  private track<T extends { dispose: () => void }>(item: T): T {
    this.disposables.push(item);
    return item;
  }

  private buildArchitecture(): void {
    const floorStone = createLimestoneTextures('#e4dcd0', true);
    floorStone.map.repeat.set(9, 40);
    floorStone.bumpMap.repeat.set(9, 40);
    floorStone.roughnessMap.repeat.set(9, 40);
    this.track(floorStone.map);
    this.track(floorStone.bumpMap);
    this.track(floorStone.roughnessMap);

    const floorMat = this.track(
      new THREE.MeshStandardMaterial({
        map: floorStone.map,
        bumpMap: floorStone.bumpMap,
        bumpScale: 0.006,
        roughnessMap: floorStone.roughnessMap,
        roughness: 0.45,
        metalness: 0.04,
      })
    );
    const floor = new THREE.Mesh(this.track(new THREE.PlaneGeometry(15.2, 74)), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -25);
    floor.receiveShadow = true;
    this.scene.add(floor);

    const wallStone = createLimestoneTextures('#eee8dc', false);
    wallStone.map.repeat.set(10, 2);
    wallStone.bumpMap.repeat.set(10, 2);
    this.track(wallStone.map);
    this.track(wallStone.bumpMap);
    this.track(wallStone.roughnessMap);

    const limestoneMat = this.track(
      new THREE.MeshStandardMaterial({
        map: wallStone.map,
        bumpMap: wallStone.bumpMap,
        bumpScale: 0.004,
        roughness: 0.86,
        metalness: 0.02,
      })
    );

    const oliveMat = this.track(
      new THREE.MeshStandardMaterial({
        color: '#223328',
        bumpMap: wallStone.bumpMap,
        bumpScale: 0.003,
        roughness: 0.82,
        metalness: 0.03,
      })
    );

    const slateOliveMat = this.track(
      new THREE.MeshStandardMaterial({
        color: '#2c3431',
        bumpMap: wallStone.bumpMap,
        bumpScale: 0.003,
        roughness: 0.84,
      })
    );

    const sageMat = this.track(
      new THREE.MeshStandardMaterial({
        color: '#ced5c9',
        bumpMap: wallStone.bumpMap,
        bumpScale: 0.003,
        roughness: 0.86,
      })
    );

    const walnutTex = createWalnutTexture();
    walnutTex.repeat.set(4, 1);
    this.track(walnutTex);
    const walnutMat = this.track(
      new THREE.MeshStandardMaterial({
        map: walnutTex,
        roughness: 0.56,
        metalness: 0.05,
      })
    );

    const bronzeMat = this.track(
      new THREE.MeshStandardMaterial({
        color: '#9c7e47',
        metalness: 0.8,
        roughness: 0.3,
      })
    );

    const ceilingMat = this.track(
      new THREE.MeshStandardMaterial({
        color: '#dfd8ca',
        roughness: 0.9,
      })
    );

    // Outer continuous museum walls (Room I–V axis)
    const wallGeo = this.track(new THREE.PlaneGeometry(74, 5.8));
    const leftWall = new THREE.Mesh(wallGeo, limestoneMat);
    leftWall.position.set(-6.85, 2.9, -25);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.receiveShadow = true;
    this.scene.add(leftWall);

    const rightWall = new THREE.Mesh(wallGeo, limestoneMat);
    rightWall.position.set(6.85, 2.9, -25);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.receiveShadow = true;
    this.scene.add(rightWall);

    // Walnut baseboards running the entire enfilade
    const baseboardGeo = this.track(new THREE.BoxGeometry(0.1, 0.22, 74));
    const leftBase = new THREE.Mesh(baseboardGeo, walnutMat);
    leftBase.position.set(-6.8, 0.11, -25);
    this.scene.add(leftBase);
    const rightBase = new THREE.Mesh(baseboardGeo, walnutMat);
    rightBase.position.set(6.8, 0.11, -25);
    this.scene.add(rightBase);

    // Ceiling & coffered walnut beams
    const ceiling = new THREE.Mesh(this.track(new THREE.PlaneGeometry(15, 74)), ceilingMat);
    ceiling.position.set(0, 5.6, -25);
    ceiling.rotation.x = Math.PI / 2;
    this.scene.add(ceiling);

    const beamGeo = this.track(new THREE.BoxGeometry(13.8, 0.2, 0.26));
    for (let z = 6; z >= -58; z -= 4.0) {
      const beam = new THREE.Mesh(beamGeo, walnutMat);
      beam.position.set(0, 5.48, z);
      this.scene.add(beam);
    }

    // Back entrance wall behind camera so pull-out feels enclosed
    const entranceBack = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(14, 5.8)),
      limestoneMat
    );
    entranceBack.position.set(0, 2.9, 12);
    entranceBack.rotation.y = Math.PI;
    this.scene.add(entranceBack);

    // Foreground entrance portal columns (Z = +7.0)
    const portalColGeo = this.track(new THREE.BoxGeometry(0.85, 5.6, 0.9));
    [-3.75, 3.75].forEach((x) => {
      const col = new THREE.Mesh(portalColGeo, limestoneMat);
      col.position.set(x, 2.8, 7.0);
      col.castShadow = true;
      col.receiveShadow = true;
      this.scene.add(col);
    });
    const portalLintel = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(8.5, 0.72, 0.96)),
      limestoneMat
    );
    portalLintel.position.set(0, 5.24, 7.0);
    this.scene.add(portalLintel);

    // Room I freestanding olive-green feature monolith (passages open on both sides!)
    const monolith = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(5.9, 5.05, 0.56)),
      oliveMat
    );
    monolith.position.set(0, 2.525, -3.8);
    monolith.castShadow = true;
    monolith.receiveShadow = true;
    this.scene.add(monolith);

    // Thin walnut & bronze cap trim around monolith
    const monolithBase = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(6.02, 0.16, 0.64)),
      walnutMat
    );
    monolithBase.position.set(0, 0.08, -3.8);
    this.scene.add(monolithBase);

    // Room II muted slate-olive wall panels (Z: -8.0 to -19.8)
    const room2PanelGeo = this.track(new THREE.BoxGeometry(0.14, 4.45, 11.4));
    const r2Left = new THREE.Mesh(room2PanelGeo, slateOliveMat);
    r2Left.position.set(-6.79, 2.38, -13.7);
    r2Left.receiveShadow = true;
    this.scene.add(r2Left);
    const r2Right = new THREE.Mesh(room2PanelGeo, slateOliveMat);
    r2Right.position.set(6.79, 2.38, -13.7);
    r2Right.receiveShadow = true;
    this.scene.add(r2Right);

    // Room IV muted sage backing panels (Z: -36.0 to -45.0)
    const room4PanelGeo = this.track(new THREE.BoxGeometry(0.14, 4.35, 9.0));
    const r4Left = new THREE.Mesh(room4PanelGeo, sageMat);
    r4Left.position.set(-6.79, 2.34, -40.3);
    r4Left.receiveShadow = true;
    this.scene.add(r4Left);
    const r4Right = new THREE.Mesh(room4PanelGeo, sageMat);
    r4Right.position.set(6.79, 2.34, -40.3);
    r4Right.receiveShadow = true;
    this.scene.add(r4Right);

    // Architectural room transition archways (between Rooms II→III, III→IV, IV→V)
    const archPierGeo = this.track(new THREE.BoxGeometry(2.65, 5.6, 0.62));
    const archHeaderGeo = this.track(new THREE.BoxGeometry(13.8, 0.85, 0.68));
    [-20.6, -34.8, -46.0].forEach((zPos) => {
      const lp = new THREE.Mesh(archPierGeo, limestoneMat);
      lp.position.set(-5.55, 2.8, zPos);
      lp.receiveShadow = true;
      this.scene.add(lp);

      const rp = new THREE.Mesh(archPierGeo, limestoneMat);
      rp.position.set(5.55, 2.8, zPos);
      rp.receiveShadow = true;
      this.scene.add(rp);

      const hdr = new THREE.Mesh(archHeaderGeo, limestoneMat);
      hdr.position.set(0, 5.18, zPos);
      this.scene.add(hdr);

      // Subtle bronze threshold inlay strip on floor
      const inlay = new THREE.Mesh(
        this.track(new THREE.PlaneGeometry(8.4, 0.08)),
        bronzeMat
      );
      inlay.rotation.x = -Math.PI / 2;
      inlay.position.set(0, 0.008, zPos);
      this.scene.add(inlay);
    });

    // Closing architectural end wall at Z = -59.6
    const endWall = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(14.2, 5.8)),
      limestoneMat
    );
    endWall.position.set(0, 2.9, -59.6);
    endWall.receiveShadow = true;
    this.scene.add(endWall);

    const endAccent = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(5.6, 4.4, 0.2)),
      oliveMat
    );
    endAccent.position.set(0, 2.4, -59.48);
    this.scene.add(endAccent);

    // Low walnut & bronze viewing benches (scaled cleanly along rooms)
    const benchSeatGeo = this.track(new THREE.BoxGeometry(2.2, 0.09, 0.58));
    const benchLegGeo = this.track(new THREE.BoxGeometry(0.06, 0.39, 0.44));
    [1.65, -13.7, -27.4, -40.3, -53.2].forEach((zPos, i) => {
      const seat = new THREE.Mesh(benchSeatGeo, walnutMat);
      seat.position.set(0, 0.44, zPos);
      seat.castShadow = i === 0;
      seat.receiveShadow = true;
      this.scene.add(seat);

      [-0.86, 0.86].forEach((lx) => {
        const leg = new THREE.Mesh(benchLegGeo, bronzeMat);
        leg.position.set(lx, 0.2, zPos);
        this.scene.add(leg);
      });
    });
  }

  private buildLighting(): void {
    // Soft global museum fill
    const hemi = new THREE.HemisphereLight('#f9f4eb', '#7e7160', 1.05);
    this.scene.add(hemi);

    // Primary hero spotlight focused on Work 01 (Sunflower painting)
    this.spotLight = new THREE.SpotLight('#fff3df', 42, 18, Math.PI * 0.22, 0.6, 1.25);
    this.spotLight.position.set(0, 4.9, -0.75);
    this.spotLight.target.position.set(0, 2.15, -3.5);
    this.spotLight.castShadow = true;
    this.spotLight.shadow.mapSize.set(2048, 2048);
    this.spotLight.shadow.bias = -0.0004;
    this.scene.add(this.spotLight);
    this.scene.add(this.spotLight.target);

    // Very restrained volumetric light cone in Room I
    const coneGeo = this.track(new THREE.ConeGeometry(1.7, 4.3, 28, 1, true));
    const coneMat = this.track(
      new THREE.MeshBasicMaterial({
        color: '#fff4df',
        transparent: true,
        opacity: 0.025,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      })
    );
    const cone = new THREE.Mesh(coneGeo, coneMat);
    cone.position.set(0, 3.35, -2.25);
    cone.rotation.x = Math.PI * 0.83;
    this.scene.add(cone);

    // Warm room-by-room ceiling gallery lighting pools (balanced, zero neon, keeps true colors)
    const roomLights: Array<{ pos: [number, number, number]; color: string; intensity: number; dist: number }> = [
      { pos: [0, 4.8, 6.2], color: '#f7ecda', intensity: 16, dist: 16 },
      { pos: [4.2, 4.6, -1.8], color: '#fff1db', intensity: 16, dist: 14 },
      { pos: [0, 4.8, -10.5], color: '#f8ecda', intensity: 22, dist: 16 },
      { pos: [0, 4.8, -16.5], color: '#f7ecda', intensity: 22, dist: 16 },
      { pos: [0, 4.9, -24.5], color: '#fff6e8', intensity: 28, dist: 17 },
      { pos: [0, 4.9, -30.5], color: '#fff6e8', intensity: 28, dist: 17 },
      { pos: [0, 4.9, -39.5], color: '#fff5e6', intensity: 28, dist: 17 },
      { pos: [0, 4.9, -49.5], color: '#fff5e4', intensity: 26, dist: 17 },
      { pos: [0, 4.9, -56.0], color: '#fff3dd', intensity: 30, dist: 18 },
    ];

    for (const cfg of roomLights) {
      const pl = new THREE.PointLight(cfg.color, cfg.intensity, cfg.dist, 1.3);
      pl.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      this.scene.add(pl);
    }
  }

  private getFrameMaterial(style: FrameStyle): THREE.MeshStandardMaterial {
    if (style === 'gold') {
      return this.track(
        new THREE.MeshStandardMaterial({ color: '#b49257', metalness: 0.78, roughness: 0.28 })
      );
    }
    if (style === 'brass-thin') {
      return this.track(
        new THREE.MeshStandardMaterial({ color: '#c4a66d', metalness: 0.82, roughness: 0.24 })
      );
    }
    if (style === 'charcoal') {
      return this.track(
        new THREE.MeshStandardMaterial({ color: '#242320', metalness: 0.25, roughness: 0.52 })
      );
    }
    return this.track(
      new THREE.MeshStandardMaterial({ color: '#3b2b20', metalness: 0.08, roughness: 0.54 })
    );
  }

  private buildArtworks(
    artworks: ArtworkItem[],
    onProgressReady?: (loaded: number, total: number) => void,
    onError?: () => void
  ): void {
    const loader = new THREE.TextureLoader();
    const weaveBump = this.track(createCanvasWeaveBump());
    const contactTex = this.track(createContactShadowTexture());
    const linerMat = this.track(
      new THREE.MeshStandardMaterial({ color: '#231b15', roughness: 0.7 })
    );
    const matBoardMat = this.track(
      new THREE.MeshStandardMaterial({ color: '#f5f0e6', roughness: 0.92 })
    );
    const frameMats: Record<FrameStyle, THREE.MeshStandardMaterial> = {
      gold: this.getFrameMaterial('gold'),
      walnut: this.getFrameMaterial('walnut'),
      charcoal: this.getFrameMaterial('charcoal'),
      'brass-thin': this.getFrameMaterial('brass-thin'),
    };
    const shadowMat = this.track(
      new THREE.MeshBasicMaterial({
        map: contactTex,
        transparent: true,
        opacity: 0.58,
        depthWrite: false,
      })
    );

    const mounted = artworks.filter((a) => !!a.wallPos);
    let loaded = 0;
    const total = mounted.length;

    mounted.forEach((art) => {
      const wp = art.wallPos!;
      // Fit exact aspect ratio within maxW × maxH — zero stretching or cropping!
      let artW = wp.maxH * art.aspectRatio;
      let artH = wp.maxH;
      if (artW > wp.maxW) {
        artW = wp.maxW;
        artH = artW / art.aspectRatio;
      }

      const isSlim = art.frame === 'brass-thin';
      const matPad = isSlim ? 0.12 : 0.16;
      const linerPad = isSlim ? 0.02 : 0.03;
      const outerPad = isSlim ? 0.045 : 0.085;

      const totalW = artW + (matPad + linerPad + outerPad) * 2;
      const totalH = artH + (matPad + linerPad + outerPad) * 2;

      const group = new THREE.Group();
      group.position.set(wp.x, wp.y, wp.z);
      group.rotation.y = wp.rotY;

      // Soft contact shadow directly on the wall behind the frame
      const shadowPlane = new THREE.Mesh(
        this.track(new THREE.PlaneGeometry(totalW * 1.18, totalH * 1.18)),
        shadowMat
      );
      shadowPlane.position.set(0, -0.04, 0.005);
      group.add(shadowPlane);

      // Outer bespoke frame molding
      const outerFrame = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(totalW, totalH, 0.082)),
        frameMats[art.frame]
      );
      outerFrame.position.z = 0.041;
      outerFrame.castShadow = art.number === '01';
      outerFrame.receiveShadow = true;
      group.add(outerFrame);

      // Shadow-gap liner
      const linerW = artW + (matPad + linerPad) * 2;
      const linerH = artH + (matPad + linerPad) * 2;
      const liner = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(linerW, linerH, 0.09)),
        linerMat
      );
      liner.position.z = 0.045;
      group.add(liner);

      // Archival ivory mat
      const matW = artW + matPad * 2;
      const matH = artH + matPad * 2;
      const matBoard = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(matW, matH, 0.096)),
        matBoardMat
      );
      matBoard.position.z = 0.048;
      group.add(matBoard);

      // Small museum number plaque below frame
      const plaqueTex = this.track(createPlaqueTexture(art.number));
      const plaqueMat = this.track(
        new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.45, metalness: 0.25 })
      );
      const plaque = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(0.24, 0.105, 0.018)),
        plaqueMat
      );
      plaque.position.set(0, -totalH / 2 - 0.16, 0.012);
      group.add(plaque);

      // Artwork surface (use full res on hero Work 01 and closing centerpiece Work 25)
      const texUrl =
        art.number === '01' || art.number === '25' ? art.src : art.thumbSrc;
      const artGeo = this.track(new THREE.PlaneGeometry(artW, artH));
      const placeholderMat = this.track(
        new THREE.MeshStandardMaterial({ color: '#e5dfd3', roughness: 0.85 })
      );
      const artMesh = new THREE.Mesh(artGeo, placeholderMat);
      artMesh.position.z = 0.099;
      group.add(artMesh);

      this.interactiveMeshes.push(artMesh);
      this.meshToArtwork.set(artMesh, art);
      this.interactiveMeshes.push(outerFrame);
      this.meshToArtwork.set(outerFrame, art);

      loader.load(
        texUrl,
        (texture) => {
          if (this.disposed) {
            texture.dispose();
            return;
          }
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
          texture.minFilter = THREE.LinearMipmapLinearFilter;
          texture.magFilter = THREE.LinearFilter;
          this.track(texture);

          const artMat = this.track(
            new THREE.MeshStandardMaterial({
              map: texture,
              bumpMap: weaveBump,
              bumpScale: 0.0018,
              roughness: 0.78,
              metalness: 0.0,
            })
          );
          artMesh.material = artMat;
          loaded += 1;
          onProgressReady?.(loaded, total);
        },
        undefined,
        () => {
          loaded += 1;
          onProgressReady?.(loaded, total);
          if (art.number === '01') onError?.();
        }
      );

      this.scene.add(group);
    });
  }

  private buildAmbientMotes(): void {
    const count = 80;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 6.5;
      positions[i * 3 + 1] = 1.0 + Math.random() * 3.4;
      positions[i * 3 + 2] = 4.0 - Math.random() * 58.0;
    }
    this.dustPositions = positions;

    const geo = this.track(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const tex = this.track(createSoftGlowTexture());
    const mat = this.track(
      new THREE.PointsMaterial({
        size: 0.048,
        map: tex,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );

    this.dustPoints = new THREE.Points(geo, mat);
    this.scene.add(this.dustPoints);
  }

  public setScrollProgress(progress: number): void {
    this.targetProgress = Math.max(0, Math.min(1, progress));
    if (this.reducedMotion) {
      const target = this.sampleCameraPose(this.targetProgress);
      this.smoothPos.copy(target.pos);
      this.smoothYawRad = target.yawRad;
    }
  }

  public getHeadYawDegrees(): number {
    return Number(THREE.MathUtils.radToDeg(this.smoothYawRad).toFixed(1));
  }

  private sampleCameraPose(t: number): { pos: THREE.Vector3; yawRad: number } {
    const clamped = Math.max(0, Math.min(1, t));
    const lastIdx = CAMERA_KEYFRAMES.length - 1;
    let i = 0;
    while (i < lastIdx - 1 && clamped > CAMERA_KEYFRAMES[i + 1].t) {
      i += 1;
    }

    const k0 = CAMERA_KEYFRAMES[i];
    const k1 = CAMERA_KEYFRAMES[i + 1];
    const span = Math.max(0.0001, k1.t - k0.t);
    const local = smoothStepEase((clamped - k0.t) / span);

    // Subtle Catmull-Rom curve interpolation for position using exact time-aligned keyframes
    const km1 = CAMERA_KEYFRAMES[Math.max(0, i - 1)];
    const k2 = CAMERA_KEYFRAMES[Math.min(lastIdx, i + 2)];
    const p0 = new THREE.Vector3(...km1.pos);
    const p1 = new THREE.Vector3(...k0.pos);
    const p2 = new THREE.Vector3(...k1.pos);
    const p3 = new THREE.Vector3(...k2.pos);
    const s = local;
    const s2 = s * s;
    const s3 = s2 * s;
    const pos = new THREE.Vector3(
      0.5 * ((2 * p1.x) + (-p0.x + p2.x) * s + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * s2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * s3),
      0.5 * ((2 * p1.y) + (-p0.y + p2.y) * s + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * s2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * s3),
      0.5 * ((2 * p1.z) + (-p0.z + p2.z) * s + (2 * p0.z - 5 * p1.z + 4 * p2.z - p3.z) * s2 + (-p0.z + 3 * p1.z - 3 * p2.z + p3.z) * s3)
    );

    const yawDeg = THREE.MathUtils.lerp(k0.yawDeg, k1.yawDeg, local);
    return { pos, yawRad: THREE.MathUtils.degToRad(yawDeg) };
  }

  private animate = (): void => {
    if (this.disposed) return;
    this.frameId = requestAnimationFrame(this.animate);

    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTime) * 0.001));
    this.lastFrameTime = now;

    const target = this.sampleCameraPose(this.targetProgress);

    if (this.reducedMotion) {
      this.smoothPos.copy(target.pos);
      this.smoothYawRad = target.yawRad;
    } else {
      // Frame-rate independent exponential damping: smooth, natural, responsive without double lag
      const posAlpha = 1 - Math.exp(-6.5 * dt);
      const yawAlpha = 1 - Math.exp(-5.0 * dt);
      const parAlpha = 1 - Math.exp(-4.5 * dt);

      this.smoothPos.lerp(target.pos, posAlpha);
      this.smoothYawRad += (target.yawRad - this.smoothYawRad) * yawAlpha;
      this.smoothParallaxX += (this.rawParallaxX - this.smoothParallaxX) * parAlpha;
      this.smoothParallaxY += (this.rawParallaxY - this.smoothParallaxY) * parAlpha;
    }

    const pointerYaw = this.reducedMotion ? 0 : this.smoothParallaxX * 0.055;
    const pointerPitch = this.reducedMotion ? 0 : this.smoothParallaxY * 0.025;
    const finalYaw = this.smoothYawRad + pointerYaw;

    this.camera.position.set(
      this.smoothPos.x,
      this.smoothPos.y + pointerPitch * 0.6,
      this.smoothPos.z
    );

    // Pure horizontal head-turning with upright horizon (zero unwanted roll/tilt)
    const lookDist = 10.0;
    this.lookTargetVec.set(
      this.camera.position.x + Math.sin(finalYaw) * lookDist,
      this.camera.position.y + pointerPitch * 1.4,
      this.camera.position.z - Math.cos(finalYaw) * lookDist
    );
    this.camera.lookAt(this.lookTargetVec);

    // Subtle illumination breathing in Room I without altering painting fidelity
    const heroPulse = this.reducedMotion ? 0 : Math.sin(now * 0.0007) * 1.4;
    this.spotLight.intensity = 42 + heroPulse;

    if (this.dustPoints && this.dustPositions && !this.reducedMotion) {
      const time = now * 0.00022;
      const attr = this.dustPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < attr.count; i++) {
        attr.setY(i, this.dustPositions[i * 3 + 1] + Math.sin(time + i * 0.9) * 0.04);
      }
      attr.needsUpdate = true;
    }

    this.renderer.render(this.scene, this.camera);
  };

  private handlePointerMove = (e: PointerEvent): void => {
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (!this.reducedMotion) {
      this.rawParallaxX = (e.clientX / window.innerWidth) * 2 - 1;
      this.rawParallaxY = -((e.clientY / window.innerHeight) * 2 - 1);
    }

    if (
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom
    ) {
      this.pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointerNDC, this.camera);
      const hits = this.raycaster.intersectObjects(this.interactiveMeshes, false);
      const hitArt = hits.length > 0 ? this.meshToArtwork.get(hits[0].object) ?? null : null;

      if (hitArt) {
        this.renderer.domElement.style.cursor = 'pointer';
        if (this.hoveredId !== hitArt.id) {
          this.hoveredId = hitArt.id;
        }
        this.onHoverArtwork?.(hitArt, e.clientX, e.clientY);
      } else {
        this.renderer.domElement.style.cursor = 'default';
        if (this.hoveredId !== null) {
          this.hoveredId = null;
          this.onHoverArtwork?.(null, 0, 0);
        }
      }
    } else if (this.hoveredId !== null) {
      this.hoveredId = null;
      this.onHoverArtwork?.(null, 0, 0);
    }
  };

  private handlePointerDown = (e: PointerEvent): void => {
    this.pointerDownPos = { x: e.clientX, y: e.clientY };
  };

  private handlePointerUp = (e: PointerEvent): void => {
    const moved = Math.hypot(
      e.clientX - this.pointerDownPos.x,
      e.clientY - this.pointerDownPos.y
    );
    if (moved > 8) return;

    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNDC, this.camera);
    const hits = this.raycaster.intersectObjects(this.interactiveMeshes, false);
    if (hits.length > 0) {
      const art = this.meshToArtwork.get(hits[0].object);
      if (art) {
        this.onSelectArtwork?.(art);
      }
    }
  };

  private handleResize = (): void => {
    if (this.disposed) return;
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    const aspect = width / height;
    this.camera.aspect = aspect;
    this.camera.fov = computeResponsiveFov(aspect);
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width <= 768 ? 1.5 : 2));
    this.renderer.setSize(width, height);
  };

  public dispose(): void {
    this.disposed = true;
    if (this.frameId !== null) cancelAnimationFrame(this.frameId);
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('pointermove', this.handlePointerMove);
    this.renderer.domElement.removeEventListener('pointerdown', this.handlePointerDown);
    this.renderer.domElement.removeEventListener('pointerup', this.handlePointerUp);

    for (const d of this.disposables) d.dispose();
    this.disposables = [];
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
