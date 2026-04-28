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

  /** Left cluster offset [x, y] — icosahedron + ring */
  left: [number, number];

  /** Right cluster offset [x, y] — torus-knot + ring */
  right: [number, number];
};

export const SCENE_CONFIG: Record<string, ModuleSceneConfig> = {
  hero: {
    camera: [0.0, 1.5, 14.0],
    left: [-3.0, 2.0],
    right: [3.0, -1.0],
  },

  expertise: {
    camera: [0, 0.5, 14],
    left: [-6.5, 3.5],
    right: [6.5, -3.0],
  },

  projects: {
    camera: [0.0, 2.0, 15.0],
    left: [-10.0, -7.0],
    right: [0.0, 5.0],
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

export const SCENE_CONFIG_MOBILE: Record<string, ModuleSceneConfig> = {
  hero: {
    camera: [9, 10, 10],
    left: [0, 0],
    right: [-3, -5],
  },

  expertise: {
    camera: [-20.0, 20.0, 8.5],
    left: [-4.0, -2.5],
    right: [7.0, 7.5],
  },

  projects: {
    camera: [-13, -8, 11],
    left: [5.0, -5.0],
    right: [2.5, 13.0],
  },

  contact: {
    camera: [-10.5, 5.0, 28.5],
    left: [5.0, -3.0],
    right: [0.0, 8.5],
  },

  about: {
    camera: [14.0, 1.0, 18.5],
    left: [-1.0, 0.0],
    right: [-2.5, -6.0],
  },
};
