import mongoose from 'mongoose';
export const CATEGORIES = ['Rights', 'Scheme', 'Helpline', 'Organization'];
export default mongoose.model('Resource', new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: CATEGORIES },
  description: { type: String, required: true, trim: true, minlength: 20 },
  contactNumber: { type: String, trim: true },
  websiteLink: { type: String, trim: true, validate: { validator: v => !v || /^https?:\/\/[^\s.]+\.\S+$/.test(v), message: 'Website must be a valid http(s) URL' } },
  dateAdded: { type: Date, default: Date.now, immutable: true }
}));
