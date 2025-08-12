import React from 'react';
import ListaCitas from './components/ListaCitas';
import CrearCita from './components/CrearCita';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Gestión de Citas Médicas</h1>
      <CrearCita />
      <hr />
      <ListaCitas />
    </div>
  );
}

export default App;
