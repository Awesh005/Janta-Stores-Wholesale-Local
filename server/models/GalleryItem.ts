import mongoose, { Schema, Document } from 'mongoose';

export interface IGalleryItem extends Document {
    src: string;
    title: string;
    category: 'Mehendi' | 'Haldi' | 'Outdoor' | 'Evening';
}

const GalleryItemSchema: Schema = new Schema({
    src: { type: String, required: true },
    title: { type: String, required: true },
    category: {
        type: String,
        enum: ['Mehendi', 'Haldi', 'Outdoor', 'Evening'],
        required: true
    }
}, { timestamps: true });

export default mongoose.model<IGalleryItem>('GalleryItem', GalleryItemSchema);
