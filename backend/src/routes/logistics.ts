import { Router } from 'express';
import Logistics from '../models/logistics';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.get('/', requireAuth, async (req: any, res) => {
  const query: any = {};
  if (req.user.role !== 'admin') {
    query['order.user'] = req.user.id;
  }
  const list = await Logistics.find(query).populate('order');
  res.json(list);
});

router.post('/', requireAuth, async (req: any, res) => {
  // create or update logistic for order
  const { order, status, location } = req.body;
  if (!order || !status) return res.status(400).json({ error: 'invalid body' });
  let doc = await Logistics.findOne({ order });
  const entry = { status, location };
  if (doc) {
    doc.status = status;
    doc.history.push(entry as any);
    doc.updatedAt = new Date();
  } else {
    doc = new Logistics({ order, status, history: [entry] });
  }
  await doc.save();
  res.json(doc);
});

export default router;
