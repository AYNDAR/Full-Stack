export const formatPrice = (price: number): string =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);

export const formatDate = (date: string | Date): string =>
  new Intl.DateTimeFormat('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(date));

export const slugify = (str: string): string =>
  str.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

export const capitalize = (str: string): string =>
  str.charAt(0).toUpperCase() + str.slice(1);

export const categoryLabel: Record<string, string> = {
  espresso: 'Espresso',
  filter: 'Filter Coffee',
  specialty: 'Specialty Drinks',
  tea: 'Teas',
  pastry: 'Pastries',
  seasonal: 'Seasonal',
};

export const categoryColors: Record<string, string> = {
  espresso: 'bg-espresso-100 text-espresso-800',
  filter: 'bg-amber-100 text-amber-800',
  specialty: 'bg-rose-100 text-rose-800',
  tea: 'bg-forest-100 text-forest-800',
  pastry: 'bg-cream-100 text-cream-800',
  seasonal: 'bg-purple-100 text-purple-800',
};
