import { Router } from 'express';
import Order from '../models/order';
import Product from '../models/product';
import { requireAuth } from '../middleware/auth';

const router = Router();

// user orders, may include their own only
router.get('/', requireAuth, async (req: any, res) => {
  const query: any = {};
  if (req.user.role !== 'admin') {
    query.user = req.user.id;
  }
  const list = await Order.find(query).limit(100);
  res.json(list);
});

router.post('/', requireAuth, async (req: any, res) => {
  const { items } = req.body;
  if (!items || !Array.isArray(items)) return res.status(400).json({ error: 'invalid items' });

  let total = 0;
  for (const it of items) {
    const prod = await Product.findById(it.productId);
    if (!prod) return res.status(400).json({ error: 'product not found' });
    if (prod.stock < it.quantity) return res.status(400).json({ error: 'insufficient stock', product: prod._id });
    total += prod.price * it.quantity;
  }

  // decrement stock
  for (const it of items) {
    await Product.findByIdAndUpdate(it.productId, { $inc: { stock: -it.quantity } });
  }

  const doc = new Order({ items, total, user: req.user.id });
  await doc.save();
  res.json(doc);
});

export default router;
