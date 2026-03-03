import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Products() {
  const [products, setProducts] = useState<any[]>([]);
  const [cart, setCart] = useState<Array<{ product: any; qty: number }>>([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    api.get('/products').then(r => setProducts(r.data));
  }, []);

  const addToCart = (product: any) => {
    setCart(prev => {
      const existing = prev.find(i => i.product._id === product._id);
      if (existing) {
        return prev.map(i => i.product._id === product._id ? { product: i.product, qty: i.qty + 1 } : i);
      } else {
        return [...prev, { product, qty: 1 }];
      }
    });
  };

  const placeOrder = async () => {
    const token = localStorage.getItem('token');
    const items = cart.map(i => ({ productId: i.product._id, quantity: i.qty }));
    try {
      const r = await api.post('/orders', { items });
      alert('order placed ' + r.data._id);
      setCart([]);
    } catch (err: any) {
      alert(err.response?.data?.error || err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Products</h2>
      <ul>
        {products.map(p => (
          <li key={p._id}>{p.name} - ¥{p.price} <button onClick={() => addToCart(p)}>Add</button></li>
        ))}
      </ul>
      <h3>Cart</h3>
      <ul>
        {cart.map((c, idx) => <li key={idx}>{c.product.name} x {c.qty}</li>)}
      </ul>
      {cart.length>0 && <button onClick={placeOrder}>Place Order</button>}
    </div>
  );
}