import mongoose from 'mongoose';
import dotenv from 'dotenv';
import MenuItem from '../models/MenuItem';
import GalleryImage from '../models/GalleryImage';

dotenv.config();

const menuItems = [
  { name: 'Ethiopian Yirgacheffe', description: 'Bright, floral single-origin pour-over with notes of jasmine and bergamot', price: 5.50, category: 'filter', tags: ['single-origin', 'pour-over'], featured: true },
  { name: 'Classic Espresso', description: 'Double shot of our house blend with a rich golden crema', price: 3.50, category: 'espresso', tags: ['bold', 'classic'], featured: true },
  { name: 'Honey Lavender Latte', description: 'Silky steamed oat milk, house lavender syrup and local wildflower honey', price: 6.50, category: 'specialty', tags: ['oat-milk', 'lavender', 'honey'], featured: true },
  { name: 'Cold Brew Tonic', description: '18-hour cold brew over sparkling tonic water with orange peel', price: 6.00, category: 'specialty', tags: ['cold', 'sparkling', 'summer'] },
  { name: 'Flat White', description: 'Microfoam milk over a ristretto double shot — velvety and intense', price: 4.50, category: 'espresso', tags: ['classic', 'milk'] },
  { name: 'Matcha Ceremonial Latte', description: 'Grade-A ceremonial matcha whisked to perfection with steamed oat milk', price: 6.00, category: 'tea', tags: ['matcha', 'oat-milk'], featured: true },
  { name: 'Colombia Huila Filter', description: 'Medium-bodied with caramel sweetness and a clean citrus finish', price: 5.00, category: 'filter', tags: ['single-origin', 'filter'] },
  { name: 'Almond Croissant', description: 'Twice-baked with house frangipane cream and toasted almonds', price: 4.50, category: 'pastry', tags: ['baked', 'almond'] },
  { name: 'Cardamom Rose Cappuccino', description: 'Seasonal blend of rose water, cardamom and velvety espresso foam', price: 6.50, category: 'seasonal', tags: ['seasonal', 'spiced'], featured: true },
  { name: 'Lemon Ricotta Cake', description: 'House-baked with fresh ricotta, lemon zest and poppy seeds', price: 5.00, category: 'pastry', tags: ['baked', 'lemon'] },
  { name: 'Cortado', description: 'Equal parts espresso and warm milk in a traditional Gibraltar glass', price: 4.00, category: 'espresso', tags: ['classic', 'small'] },
  { name: 'Chamomile Bloom Tea', description: 'Whole-flower chamomile steeped in water filtered to 85°C', price: 4.50, category: 'tea', tags: ['herbal', 'calming'] },
];

const galleryImages = [
  { title: 'Golden Hour Interior', description: 'Warm afternoon light streaming through our arched windows', url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800', category: 'interior', order: 1 },
  { title: 'The Brew Bar', description: 'Our hand-crafted wooden brew bar with copper fittings', url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800', category: 'interior', order: 2 },
  { title: 'Pour Over Ritual', description: 'Precision brewing at its finest', url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800', category: 'coffee', order: 3 },
  { title: 'Latte Art', description: 'Rosetta poured by our head barista', url: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800', category: 'coffee', order: 4 },
  { title: 'Morning Pastries', description: 'Fresh from the oven at 6am daily', url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800', category: 'food', order: 5 },
  { title: 'Cupping Event', description: 'Monthly coffee tasting with our sourcing partners', url: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800', category: 'events', order: 6 },
  { title: 'Reading Corner', description: 'Our beloved corner nook with floor-to-ceiling bookshelves', url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800', category: 'interior', order: 7 },
  { title: 'Espresso Pull', description: 'The perfect 28-second extraction', url: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=800', category: 'coffee', order: 8 },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/coffeehouse');
    console.log('Connected to MongoDB');

    await MenuItem.deleteMany({});
    await GalleryImage.deleteMany({});

    await MenuItem.insertMany(menuItems);
    await GalleryImage.insertMany(galleryImages);

    console.log('✅ Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
};

seed();
