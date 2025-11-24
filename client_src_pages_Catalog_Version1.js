import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Catalog() {
  const [products, setProducts] = useState([]);
  useEffect(()=>{
    axios.get('/api/products/list').then(res => setProducts(res.data));
  }, []);
  return (
    <div>
      <h2>Catálogo de Productos</h2>
      {products.map(p =>
        <div key={p.id}>
          <h4>{p.name}</h4>
          <img src={p.image_url} alt={p.name} width={80}/>
          <p>Precio: ${p.price} - Cantidad: {p.quantity}</p>
          <Link to={`/product/${p.id}`}>Ver detalle / Pedir</Link>
        </div>
      )}
    </div>
  );
}