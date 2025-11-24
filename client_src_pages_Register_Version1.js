import React, { useState } from 'react';
import axios from 'axios';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'producer' });
  const [ok, setOk] = useState('');
  function handleChange(e) {
    setForm({...form, [e.target.name]: e.target.value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const res = await axios.post('/api/users/register', form);
    setOk(res.data.message);
  }
  return (
    <form onSubmit={handleSubmit}>
      <h2>Registro</h2>
      <input name="name" placeholder="Nombre" onChange={handleChange} required /><br />
      <input name="email" type="email" placeholder="Email" onChange={handleChange} required /><br />
      <input name="password" type="password" placeholder="Contraseña" onChange={handleChange} required /><br />
      <select name="role" onChange={handleChange}>
        <option value="producer">Productor</option>
        <option value="consumer">Consumidor</option>
      </select><br />
      <button type="submit">Registrar</button>
      <div>{ok}</div>
    </form>
  );
}