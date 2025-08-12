import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ListaCitas() {
  const [citas, setCitas] = useState([]);

  const obtenerCitas = () => {
    axios.get('http://localhost:3000/api/citas')
      .then(res => setCitas(res.data))
      .catch(err => console.error(err));
  };

  const eliminarCita = (id) => {
    axios.delete(`http://localhost:3000/api/citas/${id}`)
      .then(() => obtenerCitas())
      .catch(err => console.error(err));
  };

  useEffect(() => {
    obtenerCitas();
  }, []);

  return (
    <div>
      <h2>Lista de Citas</h2>
      <ul>
        {citas.map(cita => (
          <li key={cita.id}>
            {cita.nombre} {cita.apellido} - {cita.fecha} {cita.hora}
            <button onClick={() => eliminarCita(cita.id)} style={{ marginLeft: '10px' }}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaCitas;
