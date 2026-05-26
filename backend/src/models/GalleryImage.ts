import mongoose, { Document, Schema } from 'mongoose';

export interface IGalleryImage extends Document {
  title: string;
  description: string;
  url: string;
  category: 'interior' | 'coffee' | 'food' | 'events' | 'team';
  order: number;
  createdAt: Date;
}

const GalleryImageSchema = new Schema<IGalleryImage>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '', trim: true },
    url: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ['interior', 'coffee', 'food', 'events', 'team'],
    },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model<IGalleryImage>('GalleryImage', GalleryImageSchema);
