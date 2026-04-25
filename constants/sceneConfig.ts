/**
 * 3D scene configuration per module.
 *
 * Coordinate system:
 *   x → right (negative = left)
 *   y → up    (negative = down)
 *   z → towards camera (higher = further from scene)
 *
 * Objects start at their ORIGIN positions (defined in Scene.tsx):
 *   Left cluster origin:  x=-5.5  y=0.5
 *   Right cluster origin: x= 5.5  y=0.5
 *
 * The values here are OFFSETS added on top of those origins.
 * The scene smoothly lerps between values when you switch modules.
 */

export type ModuleSceneConfig = {
  /** Camera position [x, y, z] */
  camera: [number, number, number];

  /** Left cluster offset [x, y] - icosahedron + ring */
  left: [number, number];

  /** Right cluster offset [x, y] - torus-knot + ring */
  right: [number, number];
};

export const SCENE_CONFIG: Record<string, ModuleSceneConfig> = {
  hero: {
    camera: [0, 2, 14],
    left: [0, 0],
    right: [0, 0],
  },

  expertise: {
    camera: [0, 0.5, 14],
    left: [-6.5, 3.5], // bottom-left corner
    right: [6.5, -3.0], // bottom-right corner
  },

  projects: {
    camera: [2, 2, 15],
    left: [-5.5, -7],
    right: [0, 6],
  },

  contact: {
    camera: [0, 0.5, 14],
    left: [-2.5, -6],
    right: [6.5, 1],
  },

  about: {
    camera: [1, 1.5, 12],
    left: [-3.0, -5],
    right: [2.0, 0],
  },
};
