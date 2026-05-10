import { useState } from 'react';
import { eliminarPoliza } from '../api';

function EliminarPoliza({ onEliminar }) {
  const [id, setId] = useState('');
  const [mensaje, setMensaje] = useState('');

  const enviar = async (e) => {
    e.preventDefault();
    const res = await eliminarPoliza(id);
    if (res.error) setMensaje(res.error);
    else {
      setMensaje(`Eliminada ${id}`);
      setId('');
      onEliminar();
    }
  };

  return (
    <form onSubmit={enviar}>
      <input
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="IDXXXXX"
      />
      <button type="submit">Eliminar</button>
      {mensaje && <span> {mensaje}</span>}
    </form>
  );
}

export default EliminarPoliza;
