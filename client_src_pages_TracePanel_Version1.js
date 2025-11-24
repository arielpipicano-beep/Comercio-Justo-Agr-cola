import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function TracePanel({ params }) {
  const [trace, setTrace] = useState(null);
  useEffect(()=>{
    axios.get(`/api/trace/${params.id}`)
      .then(res => setTrace(res.data));
  }, [params.id]);
  if (!trace) return <div>Cargando trazabilidad...</div>;
  return (
    <div>
      <h3>Trazabilidad producto</h3>
      <p>Lote: {trace.lot_code}</p>
      <p>Origen: {trace.origin}</p>
      <p>Fecha de cosecha: {trace.harvest_date}</p>
      <p>Validado: {trace.validated ? 'Sí' : 'No'}</p>
    </div>
  );
}