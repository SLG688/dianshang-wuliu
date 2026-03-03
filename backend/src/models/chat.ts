import mongoose from 'mongoose';

const ChatSchema = new mongoose.Schema({
  from: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  to: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  room: { type: String },
  content: { type: String, required: true },
  meta: { type: Object },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('ChatMessage', ChatSchema);
