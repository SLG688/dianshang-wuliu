import React, { useEffect, useState } from 'react';
import api from '../api';

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  useEffect(() => {
    api.get('/orders').then(r => setOrders(r.data));
  }, []);
  return (
    <div style={{ padding: 20 }}>
      <h2>My Orders</h2>
      <ul>
        {orders.map(o => (
          <li key={o._id}>
            {o._id} - {o.status} - ¥{o.total}
          </li>
        ))}
      </ul>
    </div>
  );
}