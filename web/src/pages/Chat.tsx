import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

export default function Chat() {
  const [messages, setMessages] = useState<any[]>([]);
  const token = localStorage.getItem('token');
  const socket = io('http://localhost:4000', { auth: { token } });

  useEffect(() => {
    socket.on('chat:message', (m: any) => {
      setMessages(prev => [...prev, m]);
    });
  }, [socket]);

  const send = () => {
    const msg = prompt('message');
    if (msg) socket.emit('chat:message', { content: msg });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Chat</h2>
      <button onClick={send}>Send</button>
      <ul>
        {messages.map((m, i) => <li key={i}>{m.content}</li>)}
      </ul>
    </div>
  );
}