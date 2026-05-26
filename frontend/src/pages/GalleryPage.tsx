import { ImageGrid } from '../components/gallery/ImageGrid';

export const GalleryPage = () => (
  <>
    <div className="page-hero">
      <img
        src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1400&q=80"
        alt="Gallery"
        className="page-hero-bg object-cover"
      />
      <div className="page-hero-overlay" />
      <div className="relative page-container text-center">
        <span className="section-label text-espresso-400">Visual Stories</span>
        <h1 className="font-display text-6xl md:text-7xl text-cream-50 font-medium">Gallery</h1>
        <p className="font-body text-cream-200/60 mt-6 max-w-lg mx-auto leading-relaxed">
          Glimpses of the light, the craft, and the community that define Aromo.
        </p>
      </div>
    </div>

    <section className="py-20 bg-cream-50">
      <div className="page-container">
        <ImageGrid />
      </div>
    </section>
  </>
);
