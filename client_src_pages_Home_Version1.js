import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div style={{padding:"2em", textAlign:"center"}}>
      <h1>Comercio Justo Agrícola</h1>
      <p>Conecta directamente productores y consumidores con trazabilidad, seguridad y precios justos.</p>
      <Link to="/catalog">Ver catálogo</Link>
      <br /><br />
      <Link to="/register">Registrarse</Link> | <Link to="/login">Iniciar sesión</Link>
    </div>
  );
}