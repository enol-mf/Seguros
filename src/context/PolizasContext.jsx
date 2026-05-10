import { createContext } from 'react';

export const PolizasContext = createContext(null);

const regex = {
  id_poliza: /^ID\d{5}$/,
  matricula: /^\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}$/,
};

export function PolizasProvider({ children }) {
  return (
    <PolizasContext.Provider value={{ regex }}>
      {children}
    </PolizasContext.Provider>
  );
}
