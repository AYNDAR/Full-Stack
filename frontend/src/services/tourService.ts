import type { TourScene } from '../types';

// Using free equirectangular panoramas from wikimedia commons as demo
export const tourScenes: TourScene[] = [
  {
    id: 'entrance',
    title: 'Entrance & Foyer',
    thumbnail: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=200',
    panorama: 'https://pannellum.org/images/cerro-toco-0.jpg',
    hotSpots: [
      { pitch: 0, yaw: 120, type: 'scene', text: 'Enter the Main Hall', sceneId: 'main-hall' },
      { pitch: -10, yaw: 30, type: 'info', text: 'Hand-carved wooden reception desk' },
    ],
  },
  {
    id: 'main-hall',
    title: 'Main Hall',
    thumbnail: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=200',
    panorama: 'https://pannellum.org/images/alma-0.jpg',
    hotSpots: [
      { pitch: 0, yaw: -90, type: 'scene', text: 'Back to Entrance', sceneId: 'entrance' },
      { pitch: 0, yaw: 90, type: 'scene', text: 'Visit the Brew Bar', sceneId: 'brew-bar' },
      { pitch: 5, yaw: 20, type: 'info', text: 'Reclaimed oak tables from a 1920s warehouse' },
    ],
  },
  {
    id: 'brew-bar',
    title: 'Brew Bar & Counter',
    thumbnail: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200',
    panorama: 'https://pannellum.org/images/bma-0.jpg',
    hotSpots: [
      { pitch: 0, yaw: 180, type: 'scene', text: 'Back to Main Hall', sceneId: 'main-hall' },
      { pitch: -5, yaw: 60, type: 'info', text: 'La Marzocca Linea PB — our pride' },
      { pitch: 10, yaw: -30, type: 'scene', text: 'Explore the Garden', sceneId: 'garden' },
    ],
  },
  {
    id: 'garden',
    title: 'Garden Terrace',
    thumbnail: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=200',
    panorama: 'https://pannellum.org/images/cerro-toco-0.jpg',
    hotSpots: [
      { pitch: 0, yaw: 0, type: 'scene', text: 'Back to Brew Bar', sceneId: 'brew-bar' },
      { pitch: -15, yaw: 150, type: 'info', text: 'Heritage olive tree — over 200 years old' },
    ],
  },
];

export const getTourScene = (id: string): TourScene | undefined =>
  tourScenes.find((s) => s.id === id);
