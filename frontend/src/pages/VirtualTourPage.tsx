import { TourViewer } from '../components/virtual-tour/TourViewer';
import { tourScenes } from '../services/tourService';
import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';

export const VirtualTourPage = () => (
  <>
    {/* Compact header */}
    <div className="bg-espresso-950 pt-28 pb-10">
      <div className="page-container">
        <span className="section-label text-espresso-400">360° Experience</span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h1 className="font-display text-5xl md:text-6xl text-cream-50 font-medium">
            Virtual Tour
          </h1>
          <p className="font-body text-cream-200/50 max-w-sm leading-relaxed">
            Explore {tourScenes.length} locations inside Aromo. Click any hotspot to move between rooms.
          </p>
        </div>
      </div>
    </div>

    {/* Tour Viewer — full width */}
    <div className="bg-espresso-900">
      <TourViewer />
    </div>

    {/* Scene descriptions */}
    <section className="py-20 bg-espresso-950">
      <div className="page-container">
        <h2 className="font-display text-3xl text-cream-50 mb-10">Spaces to Discover</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tourScenes.map((scene) => (
            <div key={scene.id} className="border border-espresso-800 p-6 hover:border-espresso-600 transition-colors group">
              {scene.thumbnail && (
                <img src={scene.thumbnail} alt={scene.title} className="w-full h-32 object-cover mb-4 opacity-70 group-hover:opacity-100 transition-opacity" />
              )}
              <h3 className="font-display text-lg text-cream-50 mb-2">{scene.title}</h3>
              <p className="font-sans text-xs text-espresso-500">
                {scene.hotSpots?.length || 0} hotspot{(scene.hotSpots?.length || 0) !== 1 ? 's' : ''}
              </p>
            </div>
          ))}
        </div>

        {/* Info note */}
        <div className="mt-12 flex items-start gap-3 p-5 border border-espresso-800 bg-espresso-900/50 max-w-2xl">
          <Info className="w-4 h-4 text-espresso-500 shrink-0 mt-0.5" />
          <p className="font-sans text-sm text-espresso-400 leading-relaxed">
            Demo panoramas are shown. To use your own 360° images, replace the panorama URLs in{' '}
            <code className="text-espresso-300 font-mono text-xs bg-espresso-800 px-1.5 py-0.5">src/services/tourService.ts</code>{' '}
            with equirectangular images from your camera or Matterport export.
          </p>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-16 bg-espresso-950 border-t border-espresso-900">
      <div className="page-container flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="font-display text-2xl text-cream-50">Ready to visit in person?</p>
        <Link to="/reservation" className="btn-primary bg-espresso-500 hover:bg-espresso-400">
          Reserve a Table <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  </>
);
