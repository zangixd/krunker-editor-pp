import './utils/color-setup.ts';
import { Controls } from './controls.ts';
import { RenderEngine } from './render.ts';
import { Player } from './player.ts';
import { MapManager } from './map.ts';
import { GizmoHelper } from './gizmo.ts';
import { setupScriptButton } from './scripting/script.ts';
import type { ShapeType } from './shapes.ts';

const canvasArea = document.getElementById("canvas-area");
if (!canvasArea) {
  throw new Error("Canvas Area does not exist");
}
const scriptButton = document.querySelector<HTMLButtonElement>("#script");
if (!scriptButton) {
  throw new Error("Script button does not exist");
}
let scriptWindow: Window | null = null;
setupScriptButton(scriptButton, scriptWindow);

const renderer = new RenderEngine(canvasArea);

const player = new Player(renderer);
player.setPosition(0, 0, 200);

const map = await MapManager.create(renderer);
const gizmo = new GizmoHelper(renderer, map);

const controls = new Controls(renderer, map, gizmo, player);

// temp
let xOff = 0;
let yOff = 0;
['cube', 'sphere', 'cylinder', 'ramp', 'ramp-solid'].forEach((shape: string) => {
  for (let j = 70; j > 0; j--) {
    map.addObject(shape as ShapeType, 'default', j - 1, { pos: [xOff, yOff, 0], scale: [100, 100, 100], opacity: 1 });
    xOff += 150;
  }
  xOff = 0;
  yOff += 150;
});
