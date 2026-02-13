import mongoose, { Schema, Document } from 'mongoose';

export interface IHeroSlide extends Document {
    image: string;
    title: string;
    subtitle: string;
}

const HeroSlideSchema: Schema = new Schema({
    image: { type: String, required: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model<IHeroSlide>('HeroSlide', HeroSlideSchema);
