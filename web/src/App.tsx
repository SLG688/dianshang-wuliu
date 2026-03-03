import React from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Chat from './pages/Chat';
import Logistics from './pages/Logistics';

function App() {
  const token = localStorage.getItem('token');
  return (
    <BrowserRouter>
      <nav style={{ padding: '10px' }}>
        {token ? (() => {
            try {
              const r: any = token ? JSON.parse(atob(token.split('.')[1])) : {};
              if (r.role === 'admin') return (<><Link to="/">Products</Link> | <Link to="/orders">Orders</Link> | <Link to="/logistics">Logistics</Link> | <Link to="/chat">Chat</Link> | <a href="#" onClick={() => {localStorage.removeItem('token'); window.location.reload();}}>Logout</a></>);
            } catch {};
            return (<><Link to="/">Products</Link> | <Link to="/orders">Orders</Link> | <Link to="/chat">Chat</Link> | <a href="#" onClick={() => {localStorage.removeItem('token'); window.location.reload();}}>Logout</a></>);
          })() : <><Link to="/login">Login</Link> | <Link to="/register">Register</Link></>}
      </nav>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={token ? <Products /> : <Navigate to="/login" />} />
        <Route path="/orders" element={token ? <Orders /> : <Navigate to="/login" />} />
        <Route path="/chat" element={token ? <Chat /> : <Navigate to="/login" />} />
        <Route path="/logistics" element={token ? <Logistics /> : <Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
