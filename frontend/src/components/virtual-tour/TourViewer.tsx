import { useEffect, useRef, useState } from "react";
import type { TourScene } from "../../types";
import { TourControls } from "./TourControls";
import { tourScenes } from "../../services/tourService";

declare global {
  interface Window {
    pannellum: {
      viewer: (
        container: string | HTMLElement,
        config: object,
      ) => PannellumViewer;
    };
  }
}

interface PannellumViewer {
  destroy: () => void;
  loadScene: (sceneId: string) => void;
  on: (event: string, handler: () => void) => void;
  isLoaded: () => boolean;
}

export const TourViewer = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<PannellumViewer | null>(null);
  const [currentScene, setCurrentScene] = useState<TourScene>(tourScenes[0]);
  const [loading, setLoading] = useState(true);
  const [pannellumReady, setPannellumReady] = useState(false);

  // Check if Pannellum is loaded
  useEffect(() => {
    const check = () => {
      if (window.pannellum) {
        setPannellumReady(true);
      } else {
        setTimeout(check, 200);
      }
    };
    check();
  }, []);

  // Build Pannellum multi-scene config
  const buildConfig = () => {
    const scenes: Record<string, object> = {};

    tourScenes.forEach((scene) => {
      scenes[scene.id] = {
        title: scene.title,
        type: "equirectangular",
        panorama: scene.panorama,
        hotSpots: (scene.hotSpots || []).map((hs) => ({
          pitch: hs.pitch,
          yaw: hs.yaw,
          type: hs.type,
          text: hs.text,
          ...(hs.type === "scene" && hs.sceneId
            ? { sceneId: hs.sceneId, sceneTransition: "fade" }
            : {}),
        })),
        autoLoad: true,
        showControls: false,
      };
    });

    return {
      default: {
        firstScene: currentScene.id,
        sceneFadeDuration: 800,
        autoLoad: true,
        showControls: false,
        compass: false,
        hfov: 100,
        minHfov: 50,
        maxHfov: 120,
      },
      scenes,
    };
  };

  // Initialise viewer when Pannellum is available
  useEffect(() => {
    if (!pannellumReady || !containerRef.current) return;

    const initViewer = () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
      }

      viewerRef.current = window.pannellum.viewer(
        containerRef.current!,
        buildConfig(),
      );

      viewerRef.current.on("load", () => setLoading(false));
      viewerRef.current.on("scenechange", () => {
        // Pannellum fires scene changes internally
      });
    };

    initViewer();

    return () => {
      viewerRef.current?.destroy();
      viewerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pannellumReady]);

  const handleSceneChange = (scene: TourScene) => {
    setLoading(true);
    setCurrentScene(scene);
    viewerRef.current?.loadScene(scene.id);
    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <div className="relative w-full h-[70vh] min-h-120">
      {/* Pannellum container */}
      <div
        ref={containerRef}
        className="absolute inset-0 bg-espresso-900"
        id="panorama"
      />

      {/* Loading overlay */}
      {loading && (
        <div className="absolute inset-0 bg-espresso-950 flex flex-col items-center justify-center z-10 gap-4">
          <div className="w-10 h-10 border-2 border-espresso-700 border-t-espresso-400 rounded-full animate-spin" />
          <p className="font-sans text-xs tracking-widest uppercase text-espresso-400">
            Loading panorama…
          </p>
        </div>
      )}

      {/* Scene title overlay */}
      {!loading && (
        <div className="absolute top-4 left-4 z-10 pointer-events-none">
          <div className="bg-espresso-950/80 backdrop-blur-sm px-4 py-2 border-l-2 border-espresso-400">
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-espresso-400">
              Viewing
            </p>
            <p className="font-display text-white text-sm mt-0.5">
              {currentScene.title}
            </p>
          </div>
        </div>
      )}

      {/* Instructions */}
      {!loading && (
        <div className="absolute bottom-4 right-4 z-10 pointer-events-none">
          <p className="font-sans text-[10px] tracking-wider text-cream-200/40 text-right">
            Click & drag to look around · Scroll to zoom
          </p>
        </div>
      )}

      {/* Scene Controls */}
      <TourControls
        scenes={tourScenes}
        currentScene={currentScene}
        onSceneChange={handleSceneChange}
      />
    </div>
  );
};
