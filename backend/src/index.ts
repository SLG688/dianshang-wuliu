import express from 'express';
import http from 'http';
import { Server as IOServer } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import productsRouter from './routes/products';
import ordersRouter from './routes/orders';
import authRouter from './routes/auth';
import chatRouter from './routes/chat';
import logisticsRouter from './routes/logistics';
import ChatMessage from './models/chat';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecom_db';
mongoose.connect(MONGO_URI).then(() => {
  console.log('MongoDB connected');
}).catch(err => {
  console.error('MongoDB connection error', err);
});

// simple health
app.get('/health', (req, res) => res.json({ ok: true }));

// product & order routes (simple)
app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/auth', authRouter);
app.use('/api/chat', chatRouter);
app.use('/api/logistics', logisticsRouter);

const server = http.createServer(app);
const io = new IOServer(server, {
  cors: { origin: '*' }
});

import jwt from 'jsonwebtoken';
const JWT_SECRET = process.env.JWT_SECRET || 'secret';

io.use((socket, next) => {
  const token = (socket.handshake.auth && socket.handshake.auth.token) || (socket.handshake.query && socket.handshake.query.token);
  if (!token) return next();
  try {
    const payload = jwt.verify(token as string, JWT_SECRET) as any;
    (socket as any).user = payload;
    return next();
  } catch (err) {
    return next();
  }
});

io.on('connection', (socket) => {
  console.log('socket connected', socket.id, (socket as any).user ? `user=${(socket as any).user.id}` : 'anon');

  socket.on('chat:message', async (msg: any) => {
    const user = (socket as any).user;
    const doc = new ChatMessage({ from: user ? user.id : null, to: msg.to || null, room: msg.room || null, content: msg.content, meta: msg.meta || {} });
    await doc.save();
    if (msg.room) io.to(msg.room).emit('chat:message', doc);
    else io.emit('chat:message', doc);
  });

  socket.on('join', (room: string) => {
    socket.join(room);
  });
});

server.listen(PORT, () => {
  console.log(`Backend listening on ${PORT}`);
});