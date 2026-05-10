const API = 'http://localhost:3001';

export const obtenerPolizas = () =>
  fetch(`${API}/polizas`).then(r => r.json());

export const obtenerPoliza = (id) =>
  fetch(`${API}/polizas/${id}`).then(r => r.json());

export const crearPoliza = (data) =>
  fetch(`${API}/polizas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(r => r.json());

export const actualizarPoliza = (data) =>
  fetch(`${API}/polizas`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(r => r.json());

export const eliminarPoliza = (id) =>
  fetch(`${API}/polizas/${id}`, { method: 'DELETE' }).then(r => r.json());

export const obtenerEstadisticas = (filtros) => {
  const params = new URLSearchParams(filtros);
  return fetch(`${API}/estadisticas?${params}`).then(r => r.json());
};
