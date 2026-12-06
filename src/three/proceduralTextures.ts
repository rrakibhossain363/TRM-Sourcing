import * as THREE from "three";

export interface ProceduralTexturePack {
  wovenLabelMap: THREE.CanvasTexture;
  twillBumpMap: THREE.CanvasTexture;
  brushedMetalBumpMap: THREE.CanvasTexture;
  slateStoneMap: THREE.CanvasTexture;
  kraftPaperMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  hangTagMap: THREE.CanvasTexture;
}

export function createProceduralTexturePack(
  maxAnisotropy: number
): ProceduralTexturePack {
  const anisotropy = Math.max(1, Math.min(maxAnisotropy || 1, 8));

  // 1. Woven Damask Brand Label Albedo (sRGB)
  const labelCanvas = document.createElement("canvas");
  labelCanvas.width = 512;
  labelCanvas.height = 256;
  const lctx = labelCanvas.getContext("2d")!;
  lctx.fillStyle = "#161922";
  lctx.fillRect(0, 0, 512, 256);

  // Subtle horizontal weft ribs
  lctx.fillStyle = "rgba(255,255,255,0.04)";
  for (let y = 0; y < 256; y += 4) {
    lctx.fillRect(0, y, 512, 1);
  }
  // Woven vermilion stitched border
  lctx.strokeStyle = "#F04E23";
  lctx.lineWidth = 6;
  lctx.strokeRect(18, 18, 476, 220);

  lctx.strokeStyle = "rgba(255,255,255,0.22)";
  lctx.setLineDash([8, 6]);
  lctx.lineWidth = 2;
  lctx.strokeRect(30, 30, 452, 196);
  lctx.setLineDash([]);

  lctx.fillStyle = "#F7F6F2";
  lctx.font = "800 44px sans-serif";
  lctx.textAlign = "center";
  lctx.textBaseline = "middle";
  lctx.fillText("TRM SOURCING", 256, 108);

  lctx.fillStyle = "#E4A853";
  lctx.font = "600 18px sans-serif";
  lctx.fillText("TRUST · RELIABILITY · QUALITY", 256, 158);

  lctx.fillStyle = "#A3A7B5";
  lctx.font = "600 14px sans-serif";
  lctx.fillText("DHAKA · BANGLADESH", 256, 194);

  const wovenLabelMap = new THREE.CanvasTexture(labelCanvas);
  wovenLabelMap.colorSpace = THREE.SRGBColorSpace;
  wovenLabelMap.anisotropy = anisotropy;

  // 2. Woven Fabric Twill Micro-Relief Bump Map (Linear)
  const twillCanvas = document.createElement("canvas");
  twillCanvas.width = 256;
  twillCanvas.height = 256;
  const tctx = twillCanvas.getContext("2d")!;
  tctx.fillStyle = "#7a7a7a";
  tctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 8) {
    for (let x = 0; x < 256; x += 8) {
      const diag = ((x + y) / 8) % 2 === 0;
      tctx.fillStyle = diag ? "#b2b2b2" : "#4a4a4a";
      tctx.fillRect(x, y, 6, 4);
    }
  }
  const twillBumpMap = new THREE.CanvasTexture(twillCanvas);
  twillBumpMap.wrapS = THREE.RepeatWrapping;
  twillBumpMap.wrapT = THREE.RepeatWrapping;
  twillBumpMap.repeat.set(6, 6);
  twillBumpMap.anisotropy = anisotropy;

  // 3. Brushed Metal Anisotropic Bump Map (Linear)
  const metalCanvas = document.createElement("canvas");
  metalCanvas.width = 256;
  metalCanvas.height = 256;
  const mctx = metalCanvas.getContext("2d")!;
  mctx.fillStyle = "#808080";
  mctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 650; i++) {
    const y = (i * 37) % 256;
    const tone = i % 2 === 0 ? 156 : 102;
    mctx.fillStyle = `rgb(${tone},${tone},${tone})`;
    mctx.fillRect(0, y, 256, 1);
  }
  const brushedMetalBumpMap = new THREE.CanvasTexture(metalCanvas);
  brushedMetalBumpMap.wrapS = THREE.RepeatWrapping;
  brushedMetalBumpMap.wrapT = THREE.RepeatWrapping;
  brushedMetalBumpMap.repeat.set(2, 2);
  brushedMetalBumpMap.anisotropy = anisotropy;

  // 4. Dark Architectural Slate Stone Pedestal Map (sRGB)
  const stoneCanvas = document.createElement("canvas");
  stoneCanvas.width = 512;
  stoneCanvas.height = 512;
  const sctx = stoneCanvas.getContext("2d")!;
  sctx.fillStyle = "#1F2129";
  sctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1800; i++) {
    const x = (i * 73) % 512;
    const y = (i * 139) % 512;
    const w = 2 + (i % 6);
    const v = 28 + (i % 18);
    sctx.fillStyle = `rgb(${v},${v + 2},${v + 7})`;
    sctx.fillRect(x, y, w, 2);
  }
  // Subtle crisp architectural inlay border
  sctx.strokeStyle = "rgba(255,255,255,0.08)";
  sctx.lineWidth = 4;
  sctx.strokeRect(20, 20, 472, 472);

  const slateStoneMap = new THREE.CanvasTexture(stoneCanvas);
  slateStoneMap.colorSpace = THREE.SRGBColorSpace;
  slateStoneMap.anisotropy = anisotropy;

  // 5. Corrugated Kraft Paper Map (sRGB)
  const kraftCanvas = document.createElement("canvas");
  kraftCanvas.width = 256;
  kraftCanvas.height = 256;
  const kctx = kraftCanvas.getContext("2d")!;
  kctx.fillStyle = "#B98B5A";
  kctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 6) {
    kctx.fillStyle = y % 12 === 0 ? "rgba(70,40,15,0.09)" : "rgba(255,235,205,0.06)";
    kctx.fillRect(0, y, 256, 3);
  }
  const kraftPaperMap = new THREE.CanvasTexture(kraftCanvas);
  kraftPaperMap.colorSpace = THREE.SRGBColorSpace;
  kraftPaperMap.wrapS = THREE.RepeatWrapping;
  kraftPaperMap.wrapT = THREE.RepeatWrapping;
  kraftPaperMap.anisotropy = anisotropy;

  // 6. Embossed Retail Hang Tag Face (sRGB)
  const tagCanvas = document.createElement("canvas");
  tagCanvas.width = 256;
  tagCanvas.height = 384;
  const gctx = tagCanvas.getContext("2d")!;
  gctx.fillStyle = "#ECE7DC";
  gctx.fillRect(0, 0, 256, 384);
  gctx.strokeStyle = "#B9B0A0";
  gctx.lineWidth = 4;
  gctx.strokeRect(16, 16, 224, 352);

  gctx.fillStyle = "#181920";
  gctx.font = "800 32px sans-serif";
  gctx.textAlign = "center";
  gctx.fillText("TRM", 128, 138);

  gctx.fillStyle = "#C93B14";
  gctx.font = "700 13px sans-serif";
  gctx.fillText("GARMENT TRIMS", 128, 174);

  // Clean simulated barcode lines
  gctx.fillStyle = "#1F2028";
  for (let i = 0; i < 24; i++) {
    const bw = i % 3 === 0 ? 4 : 2;
    gctx.fillRect(46 + i * 7, 258, bw, 46);
  }
  gctx.font = "600 11px sans-serif";
  gctx.fillText("SPEC · DHAKA BD", 128, 326);

  const hangTagMap = new THREE.CanvasTexture(tagCanvas);
  hangTagMap.colorSpace = THREE.SRGBColorSpace;
  hangTagMap.anisotropy = anisotropy;

  // 7. Soft Radial Contact Shadow Disc
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const shctx = shadowCanvas.getContext("2d")!;
  const grad = shctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  grad.addColorStop(0, "rgba(0, 0, 0, 0.72)");
  grad.addColorStop(0.55, "rgba(0, 0, 0, 0.28)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0.0)");
  shctx.fillStyle = grad;
  shctx.fillRect(0, 0, 256, 256);

  const contactShadowMap = new THREE.CanvasTexture(shadowCanvas);

  return {
    wovenLabelMap,
    twillBumpMap,
    brushedMetalBumpMap,
    slateStoneMap,
    kraftPaperMap,
    contactShadowMap,
    hangTagMap,
  };
}
