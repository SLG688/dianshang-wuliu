import { Router } from 'express';
import Product from '../models/product';
import { requireAuth } from '../middleware/auth';
import { requireAdmin } from '../middleware/roles';

const router = Router();

router.get('/', async (req, res) => {
  const list = await Product.find().limit(100);
  res.json(list);
});

// only admin can create products
router.post('/', requireAuth, requireAdmin, async (req, res) => {
  const doc = new Product(req.body);
  await doc.save();
  res.json(doc);
});

export default router;
