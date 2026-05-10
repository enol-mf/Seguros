import { useState, useContext, useEffect } from 'react';
import { PolizasContext } from '../context/PolizasContext';
import { crearPoliza, actualizarPoliza } from '../api';

const inicial = {
  id_poliza: '',
  vigencia: '',
  matricula: '',
  edad_coche: '',
  edad_tomador: '',
  cilindrada: '',
  cilindros: '',
  transmision: 'Manual',
  comb_electrico: 'Combustión',
  peso: '',
  siniestro: 0,
};

function FormularioPoliza({ polizaEditar, onTerminar }) {
  const { regex } = useContext(PolizasContext);
  const [datos, setDatos] = useState(inicial);
  const [error, setError] = useState('');

  useEffect(() => {
    if (polizaEditar) setDatos(polizaEditar);
    else setDatos(inicial);
  }, [polizaEditar]);

  const cambiar = (e) => {
    const { name, value } = e.target;
    setDatos(d => ({ ...d, [name]: value }));
  };

  const validar = () => {
    for (const [k, v] of Object.entries(datos)) {
      if (v === '' || v === null || v === undefined) {
        return `Campo obligatorio: ${k}`;
      }
    }
    if (!regex.id_poliza.test(datos.id_poliza)) {
      return 'ID inválido. Formato: IDXXXXX (5 dígitos).';
    }
    if (!regex.matricula.test(datos.matricula)) {
      return 'Matrícula inválida. Formato: 4 números + 3 letras válidas.';
    }
    if (Number(datos.vigencia) < 1 || Number(datos.vigencia) > 21) {
      return 'Vigencia debe estar entre 1 y 21 meses.';
    }
    if (Number(datos.edad_coche) < 0 || Number(datos.edad_coche) > 10) {
      return 'Edad del coche debe estar entre 0 y 10.';
    }
    if (Number(datos.edad_tomador) < 18 || Number(datos.edad_tomador) > 90) {
      return 'Edad del tomador debe estar entre 18 y 90.';
    }
    if (!['Manual', 'Automática'].includes(datos.transmision)) {
      return 'Transmisión inválida.';
    }
    if (!['Combustión', 'Eléctrico'].includes(datos.comb_electrico)) {
      return 'Combustible inválido.';
    }
    return null;
  };

  const enviar = async (e) => {
    e.preventDefault();
    const err = validar();
    if (err) { setError(err); return; }
    setError('');

    const payload = {
      ...datos,
      vigencia: Number(datos.vigencia),
      edad_coche: Number(datos.edad_coche),
      edad_tomador: Number(datos.edad_tomador),
      cilindrada: Number(datos.cilindrada),
      cilindros: Number(datos.cilindros),
      peso: Number(datos.peso),
      siniestro: Number(datos.siniestro),
    };

    if (polizaEditar) await actualizarPoliza(payload);
    else await crearPoliza(payload);
    onTerminar();
  };

  return (
    <form onSubmit={enviar}>
      <input
        name="id_poliza"
        placeholder="IDXXXXX"
        value={datos.id_poliza}
        onChange={cambiar}
        disabled={!!polizaEditar}
      />
      <input
        name="vigencia"
        type="number"
        placeholder="Vigencia (1-21)"
        value={datos.vigencia}
        onChange={cambiar}
      />
      <input
        name="matricula"
        placeholder="Matrícula (4 num + 3 letras)"
        value={datos.matricula}
        onChange={cambiar}
        disabled={!!polizaEditar}
      />
      <input
        name="edad_coche"
        type="number"
        placeholder="Edad coche (0-10)"
        value={datos.edad_coche}
        onChange={cambiar}
      />
      <input
        name="edad_tomador"
        type="number"
        placeholder="Edad tomador (18-90)"
        value={datos.edad_tomador}
        onChange={cambiar}
      />
      <input
        name="cilindrada"
        type="number"
        placeholder="Cilindrada"
        value={datos.cilindrada}
        onChange={cambiar}
      />
      <input
        name="cilindros"
        type="number"
        placeholder="Cilindros"
        value={datos.cilindros}
        onChange={cambiar}
      />
      <select name="transmision" value={datos.transmision} onChange={cambiar}>
        <option value="Manual">Manual</option>
        <option value="Automática">Automática</option>
      </select>
      <select name="comb_electrico" value={datos.comb_electrico} onChange={cambiar}>
        <option value="Combustión">Combustión</option>
        <option value="Eléctrico">Eléctrico</option>
      </select>
      <input
        name="peso"
        type="number"
        placeholder="Peso"
        value={datos.peso}
        onChange={cambiar}
      />
      <select name="siniestro" value={datos.siniestro} onChange={cambiar}>
        <option value={0}>No</option>
        <option value={1}>Sí</option>
      </select>
      <button type="submit">{polizaEditar ? 'Actualizar' : 'Crear'}</button>
      {polizaEditar && (
        <button type="button" onClick={onTerminar}>Cancelar</button>
      )}
      {error && <p>{error}</p>}
    </form>
  );
}

export default FormularioPoliza;
