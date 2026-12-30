import * as THREE from 'three/webgpu';
import { Settings, type Schema } from './settings.ts';

const NEAR_PLANE = 0.1;

const renderSchema = {
  fov: { type: 'number', label: 'Field of View', default: 90, min: 60, max: 150, step: 5 },
  far: { type: 'number', label: 'Render Distance', default: 20000, min: 100, max: 100000, step: 100 },
  antialias: { type: 'boolean', label: 'Antialiasing', default: true, needsReload: true },
  forceWebGL: { type: 'boolean', label: 'Force WebGL', default: false, needsReload: true },
  reversedDepthBuffer: { type: 'boolean', label: 'Reversed depth buffer', default: true, needsReload: true },
} as const satisfies Schema;

type FrameHandler = (delta: number, time: number) => void;

export class RenderEngine {
  readonly settings: Settings<typeof renderSchema>;
  readonly #settingUnbinders: (() => void)[] = [];

  readonly container: HTMLElement; 

  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly renderer: THREE.WebGPURenderer;
  
  readonly #frameHandlers = new Map<string, FrameHandler>();
  #lastTime: number | null = null;

  constructor(container: HTMLElement = document.body) {
    this.settings = new Settings('settings.render', renderSchema);
    this.container = container;

    // scene and camera
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      this.settings.get('fov'), 
      window.innerWidth / window.innerHeight, 
      NEAR_PLANE, 
      this.settings.get('far'),
    );

    // renderer
    this.renderer = new THREE.WebGPURenderer({
      reversedDepthBuffer: this.settings.get('reversedDepthBuffer'),
      forceWebGL: this.settings.get('forceWebGL'),
      antialias: this.settings.get('antialias'),
    });
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    container.appendChild(this.renderer.domElement);
    this.#resize();

    // setting changes
    this.#settingUnbinders.push(
      this.settings.bind('fov', (v) => this.#setCamera('fov', v)),
      this.settings.bind('far', (v) => this.#setCamera('far', v)),
    );

    window.addEventListener('resize', this.#resize);
    this.renderer.setAnimationLoop(this.#update);
  }

  #setCamera(key: 'fov' | 'far', value: number): void {
    this.camera[key] = value;
    this.camera.updateProjectionMatrix();
  }

  #update = (timeMs: number): void => {
    const time = timeMs / 1000;
    const delta = this.#lastTime === null ? 0 : time - this.#lastTime;
    this.#lastTime = time;

    for (const [_, fn] of this.#frameHandlers) {
      fn(delta, time);
    }
    
    this.renderer.render(this.scene, this.camera);
  };

  #resize = (): void => {
    let width = this.container.clientWidth;
    let height = this.container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height);
  };

  addFrameHandler(label: string, handler: FrameHandler): void {
    this.#frameHandlers.set(label, handler);
  }

  removeFrameHandler(label: string): void {
    this.#frameHandlers.delete(label);
  }

  dispose(): void {
    this.#settingUnbinders.forEach((unbind) => unbind());
    this.renderer.setAnimationLoop(null);
    window.removeEventListener('resize', this.#resize);
    this.renderer.domElement.remove();
    this.renderer.dispose();
    this.#frameHandlers.clear();
  }
}
