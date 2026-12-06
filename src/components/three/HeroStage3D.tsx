import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RectAreaLightUniformsLib } from "three/addons/lights/RectAreaLightUniformsLib.js";
import { Box, ChevronDown, ChevronUp, RotateCcw } from "lucide-react";
import {
  FINISH_THEMES,
  HERO_CAMERA_PRESETS,
  stepDampedValue,
  type CameraPresetId,
  type FinishThemeId,
} from "../../three/presets";
import {
  createCoalescedScheduler,
  createStudioRenderer,
  disposeObject3D,
  isWebGLAvailable,
} from "../../three/webglUtils";
import {
  createProceduralTexturePack,
  type ProceduralTexturePack,
} from "../../three/proceduralTextures";
import {
  applyExplodedFactor,
  buildShowroomHeroModel,
} from "../../three/accessoryModels";
import { cn } from "../../lib/utils";

const _targetCamPos = new THREE.Vector3();
const _targetCamLook = new THREE.Vector3();

export function HeroStage3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  const [finishId, setFinishId] = useState<FinishThemeId>("brass");
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>("isometric");
  const [explodeTarget, setExplodeTarget] = useState<number>(0);
  const [hudCollapsed, setHudCollapsed] = useState<boolean>(false);
  const [webglFailed, setWebglFailed] = useState<boolean>(() => !isWebGLAvailable());

  // Mutable refs bridge React controls to the single-mount Three.js lifecycle
  const engineRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    textures: ProceduralTexturePack;
    modelGroup: THREE.Group | null;
    isSoftwareGl: boolean;
    currentExplode: number;
    targetExplode: number;
    transitionActive: boolean;
    targetPreset: CameraPresetId | null;
    requestRender: () => void;
    rebuildFinish: (nextFinish: FinishThemeId) => void;
  } | null>(null);

  useEffect(() => {
    const mountEl = mountRef.current;
    if (!mountEl || !isWebGLAvailable()) {
      setWebglFailed(true);
      return;
    }

    let disposed = false;
    const { renderer, isSoftwareGl, envTexture } = createStudioRenderer(
      mountEl,
      0x111319
    );
    mountEl.innerHTML = "";
    renderer.domElement.setAttribute("data-testid", "hero-3d-canvas");
    renderer.domElement.setAttribute(
      "aria-label",
      "Interactive 3D showroom of TRM Sourcing woven labels, metal zippers, brass buttons, hang tags, thread cones, and elastic trims"
    );
    mountEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111319);
    scene.fog = new THREE.FogExp2(0x111319, 0.042);
    scene.environment = envTexture;

    const initialW = Math.max(mountEl.clientWidth || 800, 300);
    const initialH = Math.max(mountEl.clientHeight || 520, 320);
    const camera = new THREE.PerspectiveCamera(36, initialW / initialH, 0.1, 80);

    const initialPreset = HERO_CAMERA_PRESETS.isometric;
    camera.position.set(...initialPreset.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initialPreset.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.2;
    controls.maxDistance = 9.2;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2 - 0.08;
    controls.update();

    // Balanced 3-point warm/cool studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xdbe7ff, 0x261d17, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.35);
    keyLight.position.set(5.5, 7.5, 4.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4.5;
    keyLight.shadow.camera.right = 4.5;
    keyLight.shadow.camera.top = 4.5;
    keyLight.shadow.camera.bottom = -4.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x88b4ff, 1.15);
    rimLight.position.set(-5.0, 4.2, -5.0);
    scene.add(rimLight);

    let rectSoftbox: THREE.RectAreaLight | null = null;
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      rectSoftbox = new THREE.RectAreaLight(0xfff6eb, 3.2, 5.5, 2.5);
      rectSoftbox.position.set(0, 4.8, 3.2);
      rectSoftbox.lookAt(0, 0.2, 0);
      scene.add(rectSoftbox);
    }

    // Subtle dark architectural studio floor plane + crisp reference grid
    const floorGeo = new THREE.CircleGeometry(14, 64);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x161820,
      roughness: 0.9,
      metalness: 0.05,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.receiveShadow = !isSoftwareGl;
    scene.add(floor);

    const gridHelper = new THREE.GridHelper(16, 24, 0x2f3444, 0x202430);
    gridHelper.position.y = 0.006;
    scene.add(gridHelper);

    const textures = createProceduralTexturePack(
      renderer.capabilities.getMaxAnisotropy()
    );

    const rootContainer = new THREE.Group();
    scene.add(rootContainer);

    let activeModel = buildShowroomHeroModel("brass", textures, !isSoftwareGl);
    rootContainer.add(activeModel);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const scheduler = createCoalescedScheduler(
      renderer,
      scene,
      camera,
      isSoftwareGl,
      (dt) => {
        const engine = engineRef.current;
        if (!engine) return false;

        let animating = false;

        // Smooth exploded assembly layer damping
        if (Math.abs(engine.currentExplode - engine.targetExplode) > 0.002) {
          engine.currentExplode = stepDampedValue(
            engine.currentExplode,
            engine.targetExplode,
            9,
            dt
          );
          if (Math.abs(engine.currentExplode - engine.targetExplode) <= 0.002) {
            engine.currentExplode = engine.targetExplode;
          } else {
            animating = true;
          }
          if (engine.modelGroup) {
            applyExplodedFactor(engine.modelGroup, engine.currentExplode);
          }
        }

        // Smooth exponential camera preset transition
        if (engine.transitionActive && engine.targetPreset) {
          const spec = HERO_CAMERA_PRESETS[engine.targetPreset];
          _targetCamPos.set(...spec.position);
          _targetCamLook.set(...spec.target);
          const alpha = 1 - Math.exp(-7 * dt);
          camera.position.lerp(_targetCamPos, alpha);
          controls.target.lerp(_targetCamLook, alpha);

          if (
            camera.position.distanceTo(_targetCamPos) < 0.015 &&
            controls.target.distanceTo(_targetCamLook) < 0.015
          ) {
            camera.position.copy(_targetCamPos);
            controls.target.copy(_targetCamLook);
            engine.transitionActive = false;
            engine.targetPreset = null;
          } else {
            animating = true;
          }
        }

        controls.update();
        return animating;
      }
    );

    const rebuildFinish = (nextFinish: FinishThemeId) => {
      if (disposed) return;
      rootContainer.remove(activeModel);
      disposeObject3D(activeModel);
      activeModel = buildShowroomHeroModel(nextFinish, textures, !isSoftwareGl);
      applyExplodedFactor(activeModel, engineRef.current?.currentExplode ?? 0);
      rootContainer.add(activeModel);
      if (engineRef.current) {
        engineRef.current.modelGroup = activeModel;
      }
      scheduler.requestRender();
    };

    engineRef.current = {
      scene,
      camera,
      controls,
      textures,
      modelGroup: activeModel,
      isSoftwareGl,
      currentExplode: 0,
      targetExplode: 0,
      transitionActive: false,
      targetPreset: null,
      requestRender: scheduler.requestRender,
      rebuildFinish,
    };

    const handleControlStart = () => {
      if (engineRef.current) {
        engineRef.current.transitionActive = false;
        engineRef.current.targetPreset = null;
      }
    };
    const handleControlChange = () => {
      scheduler.requestRender();
    };
    controls.addEventListener("start", handleControlStart);
    controls.addEventListener("change", handleControlChange);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    const handleContextRestored = () => {
      setWebglFailed(false);
      scheduler.requestRender();
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
    renderer.domElement.addEventListener(
      "webglcontextrestored",
      handleContextRestored
    );

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || disposed) return;
      const w = Math.max(Math.round(entry.contentRect.width), 280);
      const h = Math.max(Math.round(entry.contentRect.height), 280);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      scheduler.requestRender();
    });
    resizeObserver.observe(mountEl);

    // Trigger initial render on mount
    scheduler.requestRender();

    return () => {
      disposed = true;
      engineRef.current = null;
      resizeObserver.disconnect();
      controls.removeEventListener("start", handleControlStart);
      controls.removeEventListener("change", handleControlChange);
      controls.dispose();
      renderer.domElement.removeEventListener(
        "webglcontextlost",
        handleContextLost
      );
      renderer.domElement.removeEventListener(
        "webglcontextrestored",
        handleContextRestored
      );
      scheduler.dispose();
      disposeObject3D(rootContainer);
      floorGeo.dispose();
      floorMat.dispose();
      gridHelper.geometry.dispose();
      if (Array.isArray(gridHelper.material)) {
        gridHelper.material.forEach((m) => m.dispose());
      } else {
        gridHelper.material.dispose();
      }
      envTexture.dispose();
      Object.values(textures).forEach((tex) => tex.dispose());
      renderer.dispose();
      mountEl.innerHTML = "";
    };
  }, []);

  function handleSelectFinish(id: FinishThemeId) {
    setFinishId(id);
    engineRef.current?.rebuildFinish(id);
  }

  function handleSelectCamera(presetId: CameraPresetId) {
    setCameraPreset(presetId);
    const engine = engineRef.current;
    if (!engine) return;
    if (engine.isSoftwareGl) {
      const spec = HERO_CAMERA_PRESETS[presetId];
      engine.camera.position.set(...spec.position);
      engine.controls.target.set(...spec.target);
      engine.controls.update();
      engine.requestRender();
      return;
    }
    engine.targetPreset = presetId;
    engine.transitionActive = true;
    engine.requestRender();
  }

  function handleExplodeChange(val: number) {
    setExplodeTarget(val);
    const engine = engineRef.current;
    if (!engine) return;
    engine.targetExplode = val;
    if (engine.isSoftwareGl && engine.modelGroup) {
      engine.currentExplode = val;
      applyExplodedFactor(engine.modelGroup, val);
    }
    engine.requestRender();
  }

  function handleReset() {
    setFinishId("brass");
    setCameraPreset("isometric");
    setExplodeTarget(0);
    const engine = engineRef.current;
    if (!engine) return;
    engine.rebuildFinish("brass");
    engine.targetExplode = 0;
    if (engine.isSoftwareGl) {
      engine.currentExplode = 0;
      if (engine.modelGroup) applyExplodedFactor(engine.modelGroup, 0);
      const spec = HERO_CAMERA_PRESETS.isometric;
      engine.camera.position.set(...spec.position);
      engine.controls.target.set(...spec.target);
      engine.controls.update();
      engine.requestRender();
    } else {
      engine.targetPreset = "isometric";
      engine.transitionActive = true;
      engine.requestRender();
    }
  }

  return (
    <div
      data-testid="hero-3d-stage"
      data-finish={finishId}
      data-camera={cameraPreset}
      className="relative w-full h-[350px] sm:h-[410px] lg:h-[440px] overflow-hidden rounded-2xl bg-[#111319] border border-white/10 shadow-[0_24px_60px_-20px_rgba(17,19,25,0.65)] select-none"
    >
      {webglFailed ? (
        <div className="relative h-full w-full flex items-center justify-center bg-[#111319]">
          <img
            src="/src/assets/images/hero_garment_trims_1796139954963.jpg"
            alt="Garment woven labels, brass fasteners, and sewing trims studio display"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-90"
          />
        </div>
      ) : (
        <div
          ref={mountRef}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
        />
      )}

      {/* Subtle corner spec tag (no backdrop-blur over WebGL, no pulsating dots) */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-10 inline-flex items-center gap-2 rounded-full bg-[#111319]/90 border border-white/15 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#E7E9F0]">
        <Box className="h-3.5 w-3.5 text-[#F04E23]" aria-hidden="true" />
        <span>Interactive 3D Studio · Drag to Orbit</span>
      </div>

      {/* Collapsible Bottom Control Dock */}
      <div
        className="pointer-events-auto absolute bottom-3 left-1/2 -translate-x-1/2 z-10 w-[calc(100%-24px)] max-w-[740px] flex flex-col items-center"
      >
        <button
          type="button"
          onClick={() => setHudCollapsed((prev) => !prev)}
          aria-expanded={!hudCollapsed}
          aria-label={hudCollapsed ? "Show 3D studio controls" : "Hide 3D studio controls"}
          className="mb-1.5 inline-flex min-h-[30px] items-center gap-1.5 rounded-full bg-[#151821] border border-white/15 px-3 py-1 text-[11px] font-semibold text-[#D6D8E0] hover:text-white hover:border-white/30 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04E23]"
        >
          {hudCollapsed ? (
            <>
              <ChevronUp className="h-3.5 w-3.5 text-[#F04E23]" aria-hidden="true" />
              <span>Show Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5 text-[#F04E23]" aria-hidden="true" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!hudCollapsed && (
          <div className="w-full rounded-2xl bg-[#151821]/95 border border-white/15 px-3 py-2.5 sm:px-4 sm:py-2.5 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.7)] flex flex-wrap items-center justify-between gap-2.5">
            {/* Camera Presets */}
            <div className="flex items-center gap-1" role="group" aria-label="3D camera angles">
              {(Object.keys(HERO_CAMERA_PRESETS) as CameraPresetId[]).map((presetKey) => {
                const spec = HERO_CAMERA_PRESETS[presetKey];
                const active = cameraPreset === presetKey;
                return (
                  <button
                    key={presetKey}
                    type="button"
                    onClick={() => handleSelectCamera(presetKey)}
                    className={cn(
                      "min-h-[34px] rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04E23]",
                      active
                        ? "bg-[#F04E23] text-white"
                        : "bg-white/5 text-[#C7CAD6] hover:bg-white/10 hover:text-white"
                    )}
                  >
                    {spec.label}
                  </button>
                );
              })}
            </div>

            {/* Metallic & Trim Finish Swatches */}
            <div className="flex items-center gap-1.5" role="group" aria-label="Hardware and trim finish">
              <span className="hidden sm:inline text-[10px] font-semibold uppercase tracking-wider text-[#9BA0B0] mr-0.5">
                Finish
              </span>
              {(Object.keys(FINISH_THEMES) as FinishThemeId[]).map((key) => {
                const swatch = FINISH_THEMES[key];
                const active = finishId === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-label={swatch.label}
                    aria-pressed={active}
                    title={swatch.label}
                    onClick={() => handleSelectFinish(key)}
                    className={cn(
                      "h-7 w-7 rounded-full border-2 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04E23]",
                      active
                        ? "border-white scale-110"
                        : "border-white/25 hover:border-white/60"
                    )}
                    style={{ backgroundColor: swatch.swatchHex }}
                  />
                );
              })}
            </div>

            {/* Exploded View + Reset */}
            <div className="flex items-center gap-2 ml-auto sm:ml-0">
              <label
                htmlFor="hero-3d-explode"
                className="text-[10px] font-semibold uppercase tracking-wider text-[#C7CAD6]"
              >
                Layers
              </label>
              <input
                id="hero-3d-explode"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={explodeTarget}
                onChange={(e) => handleExplodeChange(parseFloat(e.target.value))}
                className="w-16 sm:w-20 accent-[#F04E23] cursor-pointer"
                aria-label="Explode 3D trim layers"
              />
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset 3D view"
                title="Reset 3D view"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/8 text-[#D6D8E0] hover:bg-white/15 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04E23]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
