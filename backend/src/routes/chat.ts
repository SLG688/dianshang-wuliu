import { Router } from 'express';
import ChatMessage from '../models/chat';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

// fetch messages for room or between two users, paginated
router.get('/', requireAuth, async (req: AuthRequest, res) => {
  const { room, withUser, page = 1, limit = 50 } = req.query as any;
  const q: any = {};
  if (room) q.room = room;
  if (withUser) {
    const userId = req.user.id;
    q.$or = [
      { from: userId, to: withUser },
      { from: withUser, to: userId }
    ];
  }
  const skip = (Number(page) - 1) * Number(limit);
  const msgs = await ChatMessage.find(q).sort({ createdAt: -1 }).skip(skip).limit(Number(limit));
  res.json(msgs);
});

export default router;
