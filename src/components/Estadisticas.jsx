import { useState } from 'react';
import { obtenerEstadisticas } from '../api';

function Estadisticas() {
  const [filtros, setFiltros] = useState({
    transmision: '',
    comb_electrico: '',
    siniestro: '',
  });
  const [stats, setStats] = useState(null);

  const cambiar = (e) =>
    setFiltros(f => ({ ...f, [e.target.name]: e.target.value }));

  const calcular = async () => {
    const params = {};
    if (filtros.transmision) params.transmision = filtros.transmision;
    if (filtros.comb_electrico) params.comb_electrico = filtros.comb_electrico;
    if (filtros.siniestro !== '') params.siniestro = filtros.siniestro;
    setStats(await obtenerEstadisticas(params));
  };

  return (
    <div>
      <select name="transmision" value={filtros.transmision} onChange={cambiar}>
        <option value="">Todas (transmisión)</option>
        <option value="Manual">Manual</option>
        <option value="Automática">Automática</option>
      </select>
      <select name="comb_electrico" value={filtros.comb_electrico} onChange={cambiar}>
        <option value="">Todos (combustible)</option>
        <option value="Combustión">Combustión</option>
        <option value="Eléctrico">Eléctrico</option>
      </select>
      <select name="siniestro" value={filtros.siniestro} onChange={cambiar}>
        <option value="">Todas (siniestro)</option>
        <option value="1">Sí</option>
        <option value="0">No</option>
      </select>
      <button onClick={calcular}>Calcular</button>

      {stats && (
        <ul>
          <li>Total pólizas: {stats.total}</li>
          <li>Con siniestro: {stats.conSiniestro} ({stats.porcentajeSiniestro.toFixed(2)}%)</li>
          <li>Sin siniestro: {stats.sinSiniestro} ({stats.porcentajeSinSiniestro.toFixed(2)}%)</li>
          <li>Media edad coche: {stats.mediaEdadCoche.toFixed(2)}</li>
          <li>Media edad tomador: {stats.mediaEdadTomador.toFixed(2)}</li>
        </ul>
      )}
    </div>
  );
}

export default Estadisticas;
