// The four hunt scenes in play order: two sunlit, one abyssal, one at dusk.
// Difficulty rises with the difference count and the par time tightens.
import { SHALLOW_SCENES, PANEL_W, PANEL_H } from './paint-shallow.js';
import { DEEP_SCENES } from './paint-deep.js';

export { PANEL_W, PANEL_H };

export const SCENES = [...SHALLOW_SCENES, ...DEEP_SCENES];

export const TOTAL_DIFFS = SCENES.reduce((sum, scene) => sum + scene.diffs.length, 0);

export function sceneByIndex(index) {
  return SCENES[((index % SCENES.length) + SCENES.length) % SCENES.length];
}
