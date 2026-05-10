import { useState, useEffect } from 'react';
import { PolizasProvider } from './context/PolizasContext';
import TablaPolizas from './components/TablaPolizas';
import FormularioPoliza from './components/FormularioPoliza';
import EliminarPoliza from './components/EliminarPoliza';
import Estadisticas from './components/Estadisticas';
import { obtenerPolizas } from './api';

function App() {
  const [polizas, setPolizas] = useState([]);
  const [polizaEditar, setPolizaEditar] = useState(null);

  const recargar = async () => {
    setPolizas(await obtenerPolizas());
  };

  useEffect(() => { recargar(); }, []);

  return (
    <PolizasProvider>
      <h1>Gestión de Pólizas</h1>

      <h2>{polizaEditar ? 'Editar Póliza' : 'Nueva Póliza'}</h2>
      <FormularioPoliza
        polizaEditar={polizaEditar}
        onTerminar={() => { setPolizaEditar(null); recargar(); }}
      />

      <h2>Eliminar por ID</h2>
      <EliminarPoliza onEliminar={recargar} />

      <h2>Listado</h2>
      <TablaPolizas
        polizas={polizas}
        onEditar={setPolizaEditar}
        onEliminar={recargar}
      />

      <h2>Estadísticas</h2>
      <Estadisticas />
    </PolizasProvider>
  );
}

export default App;
