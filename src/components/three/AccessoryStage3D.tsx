import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RotateCcw } from "lucide-react";
import {
  FINISH_THEMES,
  INSPECTOR_CAMERA_PRESETS,
  mapCategoryTo3DModelKey,
  stepDampedValue,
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
  buildAccessoryCategoryModel,
} from "../../three/accessoryModels";
import { cn } from "../../lib/utils";

interface AccessoryStage3DProps {
  categoryId: string;
  itemTitle: string;
  fallbackImage: string;
  fallbackAlt: string;
}

export function AccessoryStage3D({
  categoryId,
  itemTitle,
  fallbackImage,
  fallbackAlt,
}: AccessoryStage3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const modelKey = mapCategoryTo3DModelKey(categoryId);

  const [finishId, setFinishId] = useState<FinishThemeId>("brass");
  const [explodeOn, setExplodeOn] = useState<boolean>(false);
  const [webglFailed, setWebglFailed] = useState<boolean>(() => !isWebGLAvailable());

  const engineRef = useRef<{
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    modelGroup: THREE.Group | null;
    isSoftwareGl: boolean;
    currentExplode: number;
    targetExplode: number;
    requestRender: () => void;
    rebuild: (nextKey: string, nextFinish: FinishThemeId) => void;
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
      0x141720
    );
    mountEl.innerHTML = "";
    renderer.domElement.setAttribute("data-testid", "accessory-3d-canvas");
    renderer.domElement.setAttribute(
      "aria-label",
      `Interactive 3D sample of ${itemTitle}`
    );
    mountEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x141720);
    scene.fog = new THREE.FogExp2(0x141720, 0.05);
    scene.environment = envTexture;

    const w = Math.max(mountEl.clientWidth || 380, 220);
    const h = Math.max(mountEl.clientHeight || 280, 200);
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 60);
    const preset = INSPECTOR_CAMERA_PRESETS.isometric;
    camera.position.set(...preset.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...preset.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 1.6;
    controls.maxDistance = 6.2;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.update();

    const hemi = new THREE.HemisphereLight(0xdce8ff, 0x261d17, 0.8);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
    keyLight.position.set(4, 6, 4);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -3;
    keyLight.shadow.camera.right = 3;
    keyLight.shadow.camera.top = 3;
    keyLight.shadow.camera.bottom = -3;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7aa8ff, 1.1);
    rimLight.position.set(-4, 3, -3.5);
    scene.add(rimLight);

    const textures: ProceduralTexturePack = createProceduralTexturePack(
      renderer.capabilities.getMaxAnisotropy()
    );

    const rootContainer = new THREE.Group();
    scene.add(rootContainer);

    let activeModel = buildAccessoryCategoryModel(
      modelKey,
      "brass",
      textures,
      !isSoftwareGl
    );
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
        const eng = engineRef.current;
        if (!eng) return false;
        let animating = false;
        if (Math.abs(eng.currentExplode - eng.targetExplode) > 0.002) {
          eng.currentExplode = stepDampedValue(
            eng.currentExplode,
            eng.targetExplode,
            9,
            dt
          );
          if (Math.abs(eng.currentExplode - eng.targetExplode) <= 0.002) {
            eng.currentExplode = eng.targetExplode;
          } else {
            animating = true;
          }
          if (eng.modelGroup) {
            applyExplodedFactor(eng.modelGroup, eng.currentExplode);
          }
        }
        controls.update();
        return animating;
      }
    );

    const rebuild = (nextKey: string, nextFinish: FinishThemeId) => {
      if (disposed) return;
      rootContainer.remove(activeModel);
      disposeObject3D(activeModel);
      activeModel = buildAccessoryCategoryModel(
        mapCategoryTo3DModelKey(nextKey),
        nextFinish,
        textures,
        !isSoftwareGl
      );
      applyExplodedFactor(activeModel, engineRef.current?.currentExplode ?? 0);
      rootContainer.add(activeModel);
      if (engineRef.current) {
        engineRef.current.modelGroup = activeModel;
      }
      scheduler.requestRender();
    };

    engineRef.current = {
      camera,
      controls,
      modelGroup: activeModel,
      isSoftwareGl,
      currentExplode: 0,
      targetExplode: 0,
      requestRender: scheduler.requestRender,
      rebuild,
    };

    const onControlChange = () => scheduler.requestRender();
    controls.addEventListener("change", onControlChange);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);

    const resizeObserver = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || disposed) return;
      const rw = Math.max(Math.round(rect.width), 200);
      const rh = Math.max(Math.round(rect.height), 180);
      camera.aspect = rw / rh;
      camera.updateProjectionMatrix();
      renderer.setSize(rw, rh);
      scheduler.requestRender();
    });
    resizeObserver.observe(mountEl);

    scheduler.requestRender();

    return () => {
      disposed = true;
      engineRef.current = null;
      resizeObserver.disconnect();
      controls.removeEventListener("change", onControlChange);
      controls.dispose();
      renderer.domElement.removeEventListener(
        "webglcontextlost",
        handleContextLost
      );
      scheduler.dispose();
      disposeObject3D(rootContainer);
      envTexture.dispose();
      Object.values(textures).forEach((tex) => tex.dispose());
      renderer.dispose();
      mountEl.innerHTML = "";
    };
  }, [modelKey, itemTitle]);

  function handleFinishChange(nextFinish: FinishThemeId) {
    setFinishId(nextFinish);
    engineRef.current?.rebuild(categoryId, nextFinish);
  }

  function handleToggleExplode() {
    const next = !explodeOn;
    setExplodeOn(next);
    const val = next ? 0.65 : 0;
    const eng = engineRef.current;
    if (!eng) return;
    eng.targetExplode = val;
    if (eng.isSoftwareGl && eng.modelGroup) {
      eng.currentExplode = val;
      applyExplodedFactor(eng.modelGroup, val);
    }
    eng.requestRender();
  }

  function handleResetView() {
    setFinishId("brass");
    setExplodeOn(false);
    const eng = engineRef.current;
    if (!eng) return;
    eng.rebuild(categoryId, "brass");
    eng.targetExplode = 0;
    eng.currentExplode = 0;
    if (eng.modelGroup) applyExplodedFactor(eng.modelGroup, 0);
    const preset = INSPECTOR_CAMERA_PRESETS.isometric;
    eng.camera.position.set(...preset.position);
    eng.controls.target.set(...preset.target);
    eng.controls.update();
    eng.requestRender();
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#141720] border border-[#2B3040] select-none">
      {webglFailed ? (
        <img
          src={fallbackImage}
          alt={fallbackAlt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          ref={mountRef}
          className="h-full w-full cursor-grab active:cursor-grabbing"
        />
      )}

      {/* Compact Solid Bottom Bar (no backdrop-blur over WebGL) */}
      {!webglFailed && (
        <div className="pointer-events-auto absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 w-[calc(100%-16px)] rounded-xl bg-[#151821]/95 border border-white/15 px-2.5 py-1.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1" role="group" aria-label="Sample finish">
            {(Object.keys(FINISH_THEMES) as FinishThemeId[]).map((key) => {
              const sw = FINISH_THEMES[key];
              const active = finishId === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-label={sw.label}
                  aria-pressed={active}
                  title={sw.label}
                  onClick={() => handleFinishChange(key)}
                  className={cn(
                    "h-5 w-5 rounded-full border transition-transform cursor-pointer",
                    active ? "border-white scale-110" : "border-white/30"
                  )}
                  style={{ backgroundColor: sw.swatchHex }}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleToggleExplode}
              className={cn(
                "rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors cursor-pointer",
                explodeOn
                  ? "bg-[#F04E23] text-white"
                  : "bg-white/10 text-[#D4D6E0] hover:bg-white/15"
              )}
            >
              {explodeOn ? "Stack" : "Layers"}
            </button>
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Reset 3D sample camera"
              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-[#D4D6E0] hover:bg-white/20 hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
