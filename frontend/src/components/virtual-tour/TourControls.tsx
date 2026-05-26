import { MapPin } from 'lucide-react';
import type { TourScene } from '../../types';

interface Props {
  scenes: TourScene[];
  currentScene: TourScene;
  onSceneChange: (scene: TourScene) => void;
}

export const TourControls = ({ scenes, currentScene, onSceneChange }: Props) => (
  <div className="absolute bottom-4 left-4 z-20">
    {/* Label */}
    <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-cream-200/40 mb-2 ml-1">
      Locations
    </p>

    {/* Scene buttons */}
    <div className="flex flex-col gap-1.5">
      {scenes.map((scene) => {
        const isActive = scene.id === currentScene.id;
        return (
          <button
            key={scene.id}
            onClick={() => onSceneChange(scene)}
            className={`group flex items-center gap-2.5 px-3 py-2 text-left transition-all duration-200 ${
              isActive
                ? 'bg-espresso-500 text-white'
                : 'bg-espresso-950/70 backdrop-blur-sm text-cream-200/60 hover:bg-espresso-800/80 hover:text-cream-100 border border-espresso-800/50'
            }`}
          >
            <MapPin className={`w-3 h-3 shrink-0 ${isActive ? 'text-cream-100' : 'text-espresso-500 group-hover:text-espresso-400'}`} />
            <span className="font-sans text-xs tracking-wide">{scene.title}</span>
            {isActive && (
              <span className="ml-auto w-1.5 h-1.5 rounded-full bg-cream-100 animate-pulse" />
            )}
          </button>
        );
      })}
    </div>
  </div>
);
