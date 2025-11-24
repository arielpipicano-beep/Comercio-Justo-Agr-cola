// Frontend con React: App base y rutas
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import OrderPanel from './pages/OrderPanel';
import TracePanel from './pages/TracePanel';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/orders" element={<OrderPanel />} />
        <Route path="/trace/:id" element={<TracePanel />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;