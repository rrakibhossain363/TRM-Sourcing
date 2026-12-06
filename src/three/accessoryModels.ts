import * as THREE from "three";
import {
  FINISH_THEMES,
  computeExplodedOffset,
  type Category3DModelKey,
  type FinishThemeId,
} from "./presets";
import type { ProceduralTexturePack } from "./proceduralTextures";

function makeRoundedRectShape(width: number, height: number, radius: number) {
  const r = Math.min(radius, width / 2, height / 2);
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2 + r, -height / 2);
  shape.lineTo(width / 2 - r, -height / 2);
  shape.quadraticCurveTo(width / 2, -height / 2, width / 2, -height / 2 + r);
  shape.lineTo(width / 2, height / 2 - r);
  shape.quadraticCurveTo(width / 2, height / 2, width / 2 - r, height / 2);
  shape.lineTo(-width / 2 + r, height / 2);
  shape.quadraticCurveTo(-width / 2, height / 2, -width / 2, height / 2 - r);
  shape.lineTo(-width / 2, -height / 2 + r);
  shape.quadraticCurveTo(-width / 2, -height / 2, -width / 2 + r, -height / 2);
  return shape;
}

function tagLayer(obj: THREE.Object3D, layerIndex: number, baseY: number) {
  obj.userData.explodeLayer = layerIndex;
  obj.userData.baseY = baseY;
  obj.position.y = baseY;
  return obj;
}

export function applyExplodedFactor(root: THREE.Object3D, explodeFactor: number) {
  root.traverse((child) => {
    if (typeof child.userData.explodeLayer === "number") {
      const baseY =
        typeof child.userData.baseY === "number" ? child.userData.baseY : 0;
      child.position.y = computeExplodedOffset(
        baseY,
        child.userData.explodeLayer,
        explodeFactor
      );
    }
  });
}

function createMaterials(
  finishId: FinishThemeId,
  textures: ProceduralTexturePack
) {
  const theme = FINISH_THEMES[finishId];

  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.slateStoneMap,
    roughness: 0.72,
    metalness: 0.08,
  });

  const fabricMat = new THREE.MeshPhysicalMaterial({
    color: theme.fabricHex,
    bumpMap: textures.twillBumpMap,
    bumpScale: 0.015,
    roughness: 0.84,
    metalness: 0.02,
    sheen: 0.55,
    sheenRoughness: 0.7,
    sheenColor: new THREE.Color(0x9ca3af),
  });

  const labelFaceMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.wovenLabelMap,
    bumpMap: textures.twillBumpMap,
    bumpScale: 0.008,
    roughness: 0.82,
    metalness: 0.04,
  });

  const metalMat = new THREE.MeshPhysicalMaterial({
    color: theme.metalHex,
    bumpMap: textures.brushedMetalBumpMap,
    bumpScale: 0.008,
    roughness: theme.metalRoughness,
    metalness: 0.92,
    anisotropy: 0.75,
    clearcoat: 0.25,
    clearcoatRoughness: 0.2,
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: theme.accentHex,
    roughness: 0.36,
    metalness: 0.18,
  });

  const kraftMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.kraftPaperMap,
    roughness: 0.88,
    metalness: 0.02,
  });

  const hangTagFaceMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.hangTagMap,
    roughness: 0.78,
    metalness: 0.04,
  });

  const threadMat = new THREE.MeshStandardMaterial({
    color: theme.cordHex,
    bumpMap: textures.twillBumpMap,
    bumpScale: 0.018,
    roughness: 0.78,
    metalness: 0.05,
  });

  const whiteElasticMat = new THREE.MeshStandardMaterial({
    color: 0xefede6,
    bumpMap: textures.twillBumpMap,
    bumpScale: 0.014,
    roughness: 0.86,
    metalness: 0.02,
  });

  return {
    stoneMat,
    fabricMat,
    labelFaceMat,
    metalMat,
    accentMat,
    kraftMat,
    hangTagFaceMat,
    threadMat,
    whiteElasticMat,
  };
}

function buildContactShadow(
  textures: ProceduralTexturePack,
  radius = 3.2,
  y = 0.014
) {
  const geo = new THREE.CircleGeometry(radius, 48);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshBasicMaterial({
    map: textures.contactShadowMap,
    transparent: true,
    depthWrite: false,
    opacity: 0.55,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = y;
  return mesh;
}

/**
 * Composite 9-part Hero Garment Accessories Studio Assembly.
 * Pivot grounded cleanly at y = 0.
 */
export function buildShowroomHeroModel(
  finishId: FinishThemeId,
  textures: ProceduralTexturePack,
  enableShadows: boolean
): THREE.Group {
  const root = new THREE.Group();
  const mats = createMaterials(finishId, textures);

  // Soft contact grounding under pedestal
  root.add(buildContactShadow(textures, 3.8, 0.012));

  // 1. Primary Plinth (Beveled Architectural Slate Slab)
  const plinthShape = makeRoundedRectShape(4.4, 3.1, 0.24);
  const plinthGeo = new THREE.ExtrudeGeometry(plinthShape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 3,
  });
  plinthGeo.rotateX(-Math.PI / 2);
  const plinth = new THREE.Mesh(plinthGeo, mats.stoneMat);
  plinth.receiveShadow = enableShadows;
  plinth.castShadow = enableShadows;
  tagLayer(plinth, 0, 0.04);
  root.add(plinth);

  // Subtle brass perimeter inlay bar along front plinth edge
  const inlayGeo = new THREE.BoxGeometry(3.8, 0.03, 0.04);
  const inlay = new THREE.Mesh(inlayGeo, mats.metalMat);
  inlay.position.set(0, 0.205, 1.46);
  tagLayer(inlay, 0, 0.205);
  root.add(inlay);

  // 2. Woven Damask Label Assembly (Centerpiece Stack)
  const labelGroup = new THREE.Group();
  labelGroup.position.set(-0.65, 0, 0.35);
  labelGroup.rotation.y = -0.14;

  const baseFoldGeo = new THREE.BoxGeometry(1.56, 0.09, 0.84);
  const baseFold = new THREE.Mesh(baseFoldGeo, mats.fabricMat);
  baseFold.castShadow = enableShadows;
  baseFold.receiveShadow = enableShadows;
  baseFold.position.y = 0.045;
  labelGroup.add(baseFold);

  const labelPlateGeo = new THREE.BoxGeometry(1.48, 0.035, 0.78);
  const labelPlate = new THREE.Mesh(labelPlateGeo, [
    mats.fabricMat,
    mats.fabricMat,
    mats.labelFaceMat,
    mats.fabricMat,
    mats.fabricMat,
    mats.fabricMat,
  ]);
  labelPlate.position.y = 0.105;
  labelPlate.castShadow = enableShadows;
  labelGroup.add(labelPlate);

  // Brass corner rivet pin anchoring label corner
  const labelPinGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.04, 24);
  const labelPin = new THREE.Mesh(labelPinGeo, mats.metalMat);
  labelPin.position.set(0.6, 0.13, -0.25);
  labelGroup.add(labelPin);

  tagLayer(labelGroup, 1, 0.21);
  root.add(labelGroup);

  // 3. Metallic Zipper Strip + Slider & Ring Puller
  const zipperGroup = new THREE.Group();
  zipperGroup.position.set(0.95, 0, 0.38);
  zipperGroup.rotation.y = 0.28;

  const zipTapeGeo = new THREE.BoxGeometry(0.56, 0.04, 2.05);
  const zipTape = new THREE.Mesh(zipTapeGeo, mats.fabricMat);
  zipTape.castShadow = enableShadows;
  zipTape.position.y = 0.02;
  zipperGroup.add(zipTape);

  // Instanced metallic teeth (22 paired teeth)
  const toothGeo = new THREE.BoxGeometry(0.09, 0.055, 0.045);
  const teethMesh = new THREE.InstancedMesh(toothGeo, mats.metalMat, 36);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 36; i++) {
    const side = i % 2 === 0 ? -0.042 : 0.042;
    const row = Math.floor(i / 2);
    dummy.position.set(side, 0.055, -0.85 + row * 0.096);
    dummy.updateMatrix();
    teethMesh.setMatrixAt(i, dummy.matrix);
  }
  teethMesh.instanceMatrix.needsUpdate = true;
  teethMesh.computeBoundingSphere();
  teethMesh.castShadow = enableShadows;
  zipperGroup.add(teethMesh);

  // Slider body + crown + ring puller
  const sliderBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.11, 0.32),
    mats.metalMat
  );
  sliderBody.position.set(0, 0.11, 0.18);
  sliderBody.castShadow = enableShadows;
  zipperGroup.add(sliderBody);

  const ringPuller = new THREE.Mesh(
    new THREE.TorusGeometry(0.16, 0.026, 16, 36),
    mats.metalMat
  );
  ringPuller.rotation.x = Math.PI / 2 - 0.15;
  ringPuller.position.set(0, 0.16, 0.44);
  ringPuller.castShadow = enableShadows;
  zipperGroup.add(ringPuller);

  tagLayer(zipperGroup, 2, 0.21);
  root.add(zipperGroup);

  // 4. Brushed Metal Tack Button + Copper Rivet Pair
  const hardwareGroup = new THREE.Group();
  hardwareGroup.position.set(-0.22, 0, -0.82);

  const buttonProfile = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.18, 0),
    new THREE.Vector2(0.18, 0.04),
    new THREE.Vector2(0.08, 0.05),
    new THREE.Vector2(0.08, 0.14),
    new THREE.Vector2(0.34, 0.15),
    new THREE.Vector2(0.36, 0.2),
    new THREE.Vector2(0.28, 0.24),
    new THREE.Vector2(0.14, 0.21),
    new THREE.Vector2(0, 0.21),
  ];
  const buttonGeo = new THREE.LatheGeometry(buttonProfile, 40);
  const tackButton = new THREE.Mesh(buttonGeo, mats.metalMat);
  tackButton.castShadow = enableShadows;
  hardwareGroup.add(tackButton);

  const centerCabochon = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.13, 0.03, 32),
    mats.accentMat
  );
  centerCabochon.position.y = 0.215;
  hardwareGroup.add(centerCabochon);

  // Accompanying denim rivet
  const rivet = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.16, 0.12, 28),
    mats.metalMat
  );
  rivet.position.set(0.62, 0.06, 0.12);
  rivet.castShadow = enableShadows;
  hardwareGroup.add(rivet);

  tagLayer(hardwareGroup, 3, 0.21);
  root.add(hardwareGroup);

  // 5. Industrial Thread Cone (LatheGeometry)
  const spoolGroup = new THREE.Group();
  spoolGroup.position.set(-1.55, 0, -0.58);

  const coneProfile = [
    new THREE.Vector2(0.06, 0),
    new THREE.Vector2(0.34, 0),
    new THREE.Vector2(0.26, 0.76),
    new THREE.Vector2(0.07, 0.84),
    new THREE.Vector2(0.07, 0.92),
    new THREE.Vector2(0.0, 0.92),
  ];
  const threadWrap = new THREE.Mesh(
    new THREE.LatheGeometry(coneProfile, 36),
    mats.threadMat
  );
  threadWrap.castShadow = enableShadows;
  spoolGroup.add(threadWrap);

  const coneCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.1, 0.14, 24),
    mats.accentMat
  );
  coneCap.position.y = 0.89;
  spoolGroup.add(coneCap);

  tagLayer(spoolGroup, 2, 0.21);
  root.add(spoolGroup);

  // 6. Kraft & Ivory Hang Tag + Brass Eyelet + Cord
  const tagGroup = new THREE.Group();
  tagGroup.position.set(0.15, 0, 0.78);
  tagGroup.rotation.y = 0.42;

  const tagCardGeo = new THREE.BoxGeometry(0.62, 0.025, 0.96);
  const tagCard = new THREE.Mesh(tagCardGeo, [
    mats.kraftMat,
    mats.kraftMat,
    mats.hangTagFaceMat,
    mats.kraftMat,
    mats.kraftMat,
    mats.kraftMat,
  ]);
  tagCard.position.y = 0.015;
  tagCard.castShadow = enableShadows;
  tagGroup.add(tagCard);

  const eyelet = new THREE.Mesh(
    new THREE.TorusGeometry(0.052, 0.015, 12, 24),
    mats.metalMat
  );
  eyelet.rotation.x = Math.PI / 2;
  eyelet.position.set(0, 0.032, -0.36);
  tagGroup.add(eyelet);

  const cordCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.035, -0.36),
    new THREE.Vector3(0.12, 0.14, -0.56),
    new THREE.Vector3(0.32, 0.05, -0.68),
  ]);
  const cordMesh = new THREE.Mesh(
    new THREE.TubeGeometry(cordCurve, 24, 0.014, 10, false),
    mats.threadMat
  );
  tagGroup.add(cordMesh);

  tagLayer(tagGroup, 4, 0.21);
  root.add(tagGroup);

  // 7. Arched Jacquard Elastic Waistband Roll
  const elasticGroup = new THREE.Group();
  elasticGroup.position.set(1.38, 0, -0.78);

  const coilOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.38, 0.38, 0.34, 36, 1, false),
    mats.whiteElasticMat
  );
  coilOuter.position.y = 0.17;
  coilOuter.castShadow = enableShadows;
  elasticGroup.add(coilOuter);

  const stripeBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.386, 0.386, 0.09, 36, 1, true),
    mats.accentMat
  );
  stripeBand.position.y = 0.17;
  elasticGroup.add(stripeBand);

  const coilCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 0.35, 28),
    mats.stoneMat
  );
  coilCore.position.y = 0.17;
  elasticGroup.add(coilCore);

  tagLayer(elasticGroup, 3, 0.21);
  root.add(elasticGroup);

  return root;
}

/**
 * Category-specific composite 3D Specimen Models for the interactive
 * Product Inspector inside AccessoryDetailModal and ProductsPage.
 */
export function buildAccessoryCategoryModel(
  modelKey: Category3DModelKey,
  finishId: FinishThemeId,
  textures: ProceduralTexturePack,
  enableShadows: boolean
): THREE.Group {
  if (modelKey === "showroom-flatlay") {
    return buildShowroomHeroModel(finishId, textures, enableShadows);
  }

  const root = new THREE.Group();
  const mats = createMaterials(finishId, textures);

  root.add(buildContactShadow(textures, 2.4, 0.012));

  // Grounded circular architectural stone pedestal
  const discGeo = new THREE.CylinderGeometry(1.72, 1.82, 0.14, 48);
  const disc = new THREE.Mesh(discGeo, mats.stoneMat);
  disc.position.y = 0.07;
  disc.receiveShadow = enableShadows;
  disc.castShadow = enableShadows;
  tagLayer(disc, 0, 0.07);
  root.add(disc);

  const trimRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.74, 0.022, 12, 64),
    mats.metalMat
  );
  trimRing.rotation.x = Math.PI / 2;
  trimRing.position.y = 0.14;
  tagLayer(trimRing, 0, 0.14);
  root.add(trimRing);

  if (modelKey === "branding-labeling") {
    const stackBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.11, 0.86),
      mats.fabricMat
    );
    stackBase.castShadow = enableShadows;
    tagLayer(stackBase, 1, 0.20);
    root.add(stackBase);

    const wovenTop = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.04, 0.78), [
      mats.fabricMat,
      mats.fabricMat,
      mats.labelFaceMat,
      mats.fabricMat,
      mats.fabricMat,
      mats.fabricMat,
    ]);
    wovenTop.castShadow = enableShadows;
    tagLayer(wovenTop, 2, 0.275);
    root.add(wovenTop);

    const hangTag = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.03, 1.04), [
      mats.kraftMat,
      mats.kraftMat,
      mats.hangTagFaceMat,
      mats.kraftMat,
      mats.kraftMat,
      mats.kraftMat,
    ]);
    hangTag.position.set(0.32, 0, 0.25);
    hangTag.rotation.y = 0.35;
    hangTag.castShadow = enableShadows;
    tagLayer(hangTag, 3, 0.33);
    root.add(hangTag);

    const brassPin = new THREE.Mesh(
      new THREE.TorusGeometry(0.06, 0.018, 12, 24),
      mats.metalMat
    );
    brassPin.rotation.x = Math.PI / 2;
    brassPin.position.set(0.2, 0, -0.14);
    tagLayer(brassPin, 3, 0.36);
    root.add(brassPin);
  } else if (modelKey === "trims-webbing") {
    const rollOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.62, 0.44, 48),
      mats.whiteElasticMat
    );
    rollOuter.position.set(-0.22, 0, 0);
    rollOuter.castShadow = enableShadows;
    tagLayer(rollOuter, 1, 0.37);
    root.add(rollOuter);

    const accentStripe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.628, 0.628, 0.12, 48, 1, true),
      mats.accentMat
    );
    accentStripe.position.set(-0.22, 0, 0);
    tagLayer(accentStripe, 1, 0.37);
    root.add(accentStripe);

    const innerCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.45, 32),
      mats.stoneMat
    );
    innerCore.position.set(-0.22, 0, 0);
    tagLayer(innerCore, 1, 0.37);
    root.add(innerCore);

    // Drawstring cord with dual metallic aglets
    const cordPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.45, 0.04, 0.72),
      new THREE.Vector3(0.66, 0.06, 0.1),
      new THREE.Vector3(0.42, 0.05, -0.55),
      new THREE.Vector3(0.84, 0.04, -0.78),
    ]);
    const cordMesh = new THREE.Mesh(
      new THREE.TubeGeometry(cordPath, 40, 0.036, 14, false),
      mats.threadMat
    );
    cordMesh.castShadow = enableShadows;
    tagLayer(cordMesh, 2, 0.15);
    root.add(cordMesh);

    const agletA = new THREE.Mesh(
      new THREE.CylinderGeometry(0.044, 0.044, 0.22, 20),
      mats.metalMat
    );
    agletA.rotation.x = Math.PI / 2;
    agletA.position.set(0.45, 0, 0.78);
    tagLayer(agletA, 2, 0.19);
    root.add(agletA);
  } else if (modelKey === "hardware-closure") {
    // Parallel zipper track with teeth & slider puller
    const tape = new THREE.Mesh(
      new THREE.BoxGeometry(0.66, 0.05, 1.9),
      mats.fabricMat
    );
    tape.position.set(-0.32, 0, 0);
    tape.castShadow = enableShadows;
    tagLayer(tape, 1, 0.17);
    root.add(tape);

    const toothGeo = new THREE.BoxGeometry(0.1, 0.06, 0.05);
    const teeth = new THREE.InstancedMesh(toothGeo, mats.metalMat, 30);
    const d = new THREE.Object3D();
    for (let i = 0; i < 30; i++) {
      d.position.set(
        -0.32 + (i % 2 === 0 ? -0.05 : 0.05),
        0.055,
        -0.78 + Math.floor(i / 2) * 0.108
      );
      d.updateMatrix();
      teeth.setMatrixAt(i, d.matrix);
    }
    teeth.instanceMatrix.needsUpdate = true;
    teeth.computeBoundingSphere();
    tagLayer(teeth, 1, 0.17);
    root.add(teeth);

    const slider = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 0.12, 0.34),
      mats.metalMat
    );
    slider.position.set(-0.32, 0, 0.16);
    slider.castShadow = enableShadows;
    tagLayer(slider, 2, 0.27);
    root.add(slider);

    const pullRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.17, 0.028, 16, 32),
      mats.metalMat
    );
    pullRing.rotation.x = Math.PI / 2 - 0.15;
    pullRing.position.set(-0.32, 0, 0.44);
    tagLayer(pullRing, 2, 0.31);
    root.add(pullRing);

    // Sculpted Denim Tack Button + Copper Rivet
    const btn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.34, 0.14, 36),
      mats.metalMat
    );
    btn.position.set(0.62, 0, -0.25);
    btn.castShadow = enableShadows;
    tagLayer(btn, 2, 0.22);
    root.add(btn);

    const btnInlay = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.04, 28),
      mats.accentMat
    );
    btnInlay.position.set(0.62, 0, -0.25);
    tagLayer(btnInlay, 3, 0.30);
    root.add(btnInlay);
  } else if (modelKey === "packaging-tapes") {
    // Export Corrugated Master Carton Box
    const boxBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.72, 0.92),
      mats.kraftMat
    );
    boxBody.position.set(-0.24, 0, -0.05);
    boxBody.castShadow = enableShadows;
    tagLayer(boxBody, 1, 0.50);
    root.add(boxBody);

    // Printed shipping stripe band across carton
    const boxTapeSeal = new THREE.Mesh(
      new THREE.BoxGeometry(1.17, 0.08, 0.24),
      mats.accentMat
    );
    boxTapeSeal.position.set(-0.24, 0, -0.05);
    tagLayer(boxTapeSeal, 2, 0.87);
    root.add(boxTapeSeal);

    // Side Tape Roll (Hollow Cylinder + Inner Kraft Core)
    const tapeRoll = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.38, 0.24, 36),
      mats.kraftMat
    );
    tapeRoll.position.set(0.75, 0, 0.34);
    tapeRoll.castShadow = enableShadows;
    tagLayer(tapeRoll, 1, 0.26);
    root.add(tapeRoll);

    const tapeCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 0.25, 28),
      mats.stoneMat
    );
    tapeCore.position.set(0.75, 0, 0.34);
    tagLayer(tapeCore, 1, 0.26);
    root.add(tapeCore);
  } else {
    // fashion-accessories: Woven belt strap loop + brushed metal prong buckle
    const strapLoop = new THREE.Mesh(
      new THREE.TorusGeometry(0.72, 0.14, 16, 48),
      mats.fabricMat
    );
    strapLoop.rotation.x = Math.PI / 2;
    strapLoop.scale.set(1.25, 0.72, 1.0);
    strapLoop.castShadow = enableShadows;
    tagLayer(strapLoop, 1, 0.28);
    root.add(strapLoop);

    const strapStripe = new THREE.Mesh(
      new THREE.TorusGeometry(0.72, 0.06, 12, 48),
      mats.accentMat
    );
    strapStripe.rotation.x = Math.PI / 2;
    strapStripe.scale.set(1.27, 0.73, 1.05);
    tagLayer(strapStripe, 1, 0.29);
    root.add(strapStripe);

    const buckleFrame = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.052, 14, 28),
      mats.metalMat
    );
    buckleFrame.rotation.x = Math.PI / 2;
    buckleFrame.position.set(0.88, 0, 0);
    buckleFrame.castShadow = enableShadows;
    tagLayer(buckleFrame, 2, 0.34);
    root.add(buckleFrame);

    const prong = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.42, 12),
      mats.metalMat
    );
    prong.rotation.z = Math.PI / 2;
    prong.position.set(0.88, 0, 0);
    tagLayer(prong, 2, 0.36);
    root.add(prong);
  }

  return root;
}
