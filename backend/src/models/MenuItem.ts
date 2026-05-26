import mongoose, { Document, Schema } from 'mongoose';

export interface IMenuItem extends Document {
  name: string;
  description: string;
  price: number;
  category: 'espresso' | 'filter' | 'specialty' | 'tea' | 'pastry' | 'seasonal';
  image: string;
  tags: string[];
  isAvailable: boolean;
  featured: boolean;
  createdAt: Date;
}

const MenuItemSchema = new Schema<IMenuItem>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    category: {
      type: String,
      required: true,
      enum: ['espresso', 'filter', 'specialty', 'tea', 'pastry', 'seasonal'],
    },
    image: { type: String, default: '' },
    tags: [{ type: String, trim: true }],
    isAvailable: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<IMenuItem>('MenuItem', MenuItemSchema);
