import mongoose from 'mongoose';

const LogisticsSchema = new mongoose.Schema({
  order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
  status: { type: String, default: 'pending' },
  history: [
    {
      status: String,
      location: String,
      timestamp: { type: Date, default: Date.now }
    }
  ],
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('Logistics', LogisticsSchema);
