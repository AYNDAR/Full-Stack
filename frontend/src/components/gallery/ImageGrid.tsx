import { useState } from 'react';
import { fetchGalleryImages } from '../../services/api';
import { Spinner } from '../common/Spinner';
import { ErrorMessage } from '../common/ErrorMessage';
import { Lightbox } from './Lightbox';
import type { GalleryImage } from '../../types';
import { useEffect } from 'react';

const FILTER_CATS = ['all', 'interior', 'coffee', 'food', 'events', 'team'] as const;
type FilterCat = (typeof FILTER_CATS)[number];

const catLabel: Record<string, string> = {
  all: 'All', interior: 'Interior', coffee: 'Coffee', food: 'Food', events: 'Events', team: 'Team',
};

export const ImageGrid = () => {
  const [activeFilter, setActiveFilter] = useState<FilterCat>('all');
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setLoading(true);
    fetchGalleryImages(activeFilter === 'all' ? {} : { category: activeFilter })
      .then((r) => { setImages(r.data); setError(null); })
      .catch(() => setError('Failed to load gallery'))
      .finally(() => setLoading(false));
  }, [activeFilter]);

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {FILTER_CATS.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`font-sans text-xs tracking-[0.2em] uppercase px-4 py-2 border transition-all duration-200 ${
              activeFilter === cat
                ? 'bg-espresso-700 border-espresso-700 text-white'
                : 'border-espresso-200 text-espresso-600 hover:border-espresso-400'
            }`}
          >
            {catLabel[cat]}
          </button>
        ))}
      </div>

      {loading ? (
        <Spinner label="Loading gallery…" />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((img, i) => (
            <button
              key={img._id}
              onClick={() => setLightboxIndex(i)}
              className="block w-full break-inside-avoid overflow-hidden group relative focus:outline-none focus:ring-2 focus:ring-espresso-400"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-espresso-950/0 group-hover:bg-espresso-950/50 transition-all duration-300 flex items-end p-4">
                <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="font-display text-white text-sm font-medium">{img.title}</p>
                  {img.description && (
                    <p className="font-sans text-cream-200/70 text-xs mt-0.5">{img.description}</p>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
  );
};
