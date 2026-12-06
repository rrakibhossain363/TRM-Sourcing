export type FinishThemeId = "brass" | "gunmetal" | "copper";

export type CameraPresetId = "isometric" | "top" | "macro";

export type Category3DModelKey =
  | "showroom-flatlay"
  | "branding-labeling"
  | "trims-webbing"
  | "hardware-closure"
  | "packaging-tapes"
  | "fashion-accessories";

export interface FinishThemeSpec {
  id: FinishThemeId;
  label: string;
  swatchHex: string;
  metalHex: number;
  metalRoughness: number;
  accentHex: number;
  fabricHex: number;
  cordHex: number;
}

export const FINISH_THEMES: Record<FinishThemeId, FinishThemeSpec> = {
  brass: {
    id: "brass",
    label: "Brushed Brass",
    swatchHex: "#D4A857",
    metalHex: 0xd9ad5b,
    metalRoughness: 0.24,
    accentHex: 0xf04e23,
    fabricHex: 0x1b2333,
    cordHex: 0x262933,
  },
  gunmetal: {
    id: "gunmetal",
    label: "Gunmetal Steel",
    swatchHex: "#6B7280",
    metalHex: 0x7a828e,
    metalRoughness: 0.2,
    accentHex: 0x3b82f6,
    fabricHex: 0x1e2026,
    cordHex: 0x16181d,
  },
  copper: {
    id: "copper",
    label: "Vermilion Copper",
    swatchHex: "#D96B43",
    metalHex: 0xcf6e49,
    metalRoughness: 0.22,
    accentHex: 0xe8b954,
    fabricHex: 0x2a1f1d,
    cordHex: 0x3c2c27,
  },
};

export interface CameraPresetSpec {
  id: CameraPresetId;
  label: string;
  position: readonly [number, number, number];
  target: readonly [number, number, number];
}

export const HERO_CAMERA_PRESETS: Record<CameraPresetId, CameraPresetSpec> = {
  isometric: {
    id: "isometric",
    label: "Studio 3/4",
    position: [5.15, 3.85, 5.65],
    target: [0, -0.08, 0.35],
  },
  top: {
    id: "top",
    label: "Flatlay Top",
    position: [0.01, 6.4, 1.55],
    target: [0, 0.05, 0.25],
  },
  macro: {
    id: "macro",
    label: "Trim Macro",
    position: [2.5, 2.15, 2.85],
    target: [0.15, 0.28, 0.2],
  },
};

export const INSPECTOR_CAMERA_PRESETS: Record<CameraPresetId, CameraPresetSpec> = {
  isometric: {
    id: "isometric",
    label: "3/4 View",
    position: [3.45, 2.5, 3.8],
    target: [0, 0.05, 0.18],
  },
  top: {
    id: "top",
    label: "Top View",
    position: [0.01, 4.4, 1.0],
    target: [0, 0.1, 0.15],
  },
  macro: {
    id: "macro",
    label: "Close-Up",
    position: [1.85, 1.45, 2.05],
    target: [0, 0.22, 0.1],
  },
};

export function resolve3DFinishId(raw: string | null | undefined): FinishThemeId {
  if (raw === "gunmetal" || raw === "copper" || raw === "brass") {
    return raw;
  }
  return "brass";
}

export function resolveCameraPresetId(
  raw: string | null | undefined
): CameraPresetId {
  if (raw === "top" || raw === "macro" || raw === "isometric") {
    return raw;
  }
  return "isometric";
}

export function mapCategoryTo3DModelKey(
  categoryId: string | null | undefined
): Category3DModelKey {
  switch (categoryId) {
    case "branding-labeling":
      return "branding-labeling";
    case "trims-webbing":
      return "trims-webbing";
    case "hardware-closure":
      return "hardware-closure";
    case "packaging-tapes":
      return "packaging-tapes";
    case "fashion-accessories":
      return "fashion-accessories";
    default:
      return "showroom-flatlay";
  }
}

/**
 * Pure deterministic vertical lift calculation for exploded assembly previews.
 * Layer index >= 1 rises progressively above its grounded baseY coordinate.
 */
export function computeExplodedOffset(
  baseY: number,
  layerIndex: number,
  explodeFactor: number,
  stepHeight = 0.28
): number {
  const clampedFactor = Math.max(0, Math.min(1, explodeFactor));
  const safeLayer = Math.max(0, layerIndex);
  return baseY + safeLayer * stepHeight * clampedFactor;
}

/**
 * Frame-rate-independent exponential smoothing matching THREE.MathUtils.damp.
 */
export function stepDampedValue(
  current: number,
  target: number,
  lambda: number,
  deltaSeconds: number
): number {
  const dt = Math.max(0, Math.min(0.1, deltaSeconds));
  const alpha = 1 - Math.exp(-lambda * dt);
  return current + (target - current) * alpha;
}
