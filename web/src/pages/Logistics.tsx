import React, { useEffect, useState } from 'react';
import api from '../api';
import jwtDecode from 'jwt-decode';

interface TokenPayload { role?: string; }

export default function Logistics() {
  const [entries, setEntries] = useState<any[]>([]);
  const [orderId, setOrderId] = useState('');
  const [status, setStatus] = useState('');
  const [location, setLocation] = useState('');
  const token = localStorage.getItem('token');
  let role = '';
  try { role = token ? (jwtDecode(token) as TokenPayload).role || '' : ''; } catch { }

  useEffect(() => {
    api.get('/logistics').then(r => setEntries(r.data));
  }, []);

  const update = async () => {
    try {
      const r = await api.post('/logistics', { order: orderId, status, location });
      alert('updated');
      setEntries(prev => [...prev.filter(e=>e.order._id!==r.data.order), r.data]);
    } catch (err: any) {
      alert(err.response?.data?.error || err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Logistics</h2>
      {role === 'admin' && (
        <div>
          <h3>Update</h3>
          <div><input placeholder="orderId" value={orderId} onChange={e=>setOrderId(e.target.value)}/></div>
          <div><input placeholder="status" value={status} onChange={e=>setStatus(e.target.value)}/></div>
          <div><input placeholder="location" value={location} onChange={e=>setLocation(e.target.value)}/></div>
          <button onClick={update}>Send</button>
        </div>
      )}
      <ul>
        {entries.map(e=> (<li key={e._id}>{e.order?e.order._id:'?'} - {e.status} ({e.location||''})</li>))}
      </ul>
    </div>
  );
}