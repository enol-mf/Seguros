import { eliminarPoliza } from '../api';

function TablaPolizas({ polizas, onEditar, onEliminar }) {
  const handleEliminar = async (id) => {
    await eliminarPoliza(id);
    onEliminar();
  };

  return (
    <table border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>Vigencia</th>
          <th>Matrícula</th>
          <th>Edad coche</th>
          <th>Edad tomador</th>
          <th>Cilindrada</th>
          <th>Cilindros</th>
          <th>Transmisión</th>
          <th>Comb./Eléc.</th>
          <th>Peso</th>
          <th>Siniestro</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {polizas.map(p => (
          <tr key={p.id_poliza}>
            <td>{p.id_poliza}</td>
            <td>{p.vigencia}</td>
            <td>{p.matricula}</td>
            <td>{p.edad_coche}</td>
            <td>{p.edad_tomador}</td>
            <td>{p.cilindrada}</td>
            <td>{p.cilindros}</td>
            <td>{p.transmision}</td>
            <td>{p.comb_electrico}</td>
            <td>{p.peso}</td>
            <td>{p.siniestro === 1 ? 'Sí' : 'No'}</td>
            <td>
              <button onClick={() => onEditar(p)}>Editar</button>
              <button onClick={() => handleEliminar(p.id_poliza)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TablaPolizas;
