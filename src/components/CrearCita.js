import React, { useState } from 'react';
import axios from 'axios';

function CrearCita() {
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    doctor: '',
    fecha: '',
    hora: ''
  });

  const manejarCambio = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const enviarCita = (e) => {
    e.preventDefault();
    axios.post('http://localhost:3000/api/citas', form)
      .then(() => {
        alert('Cita creada con éxito');
        setForm({ nombre: '', apellido: '', doctor: '', fecha: '', hora: '' });
      })
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h2>Crear Cita</h2>
      <form onSubmit={enviarCita}>
        <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={manejarCambio} required />
        <input name="apellido" placeholder="Apellido" value={form.apellido} onChange={manejarCambio} required />
        <input name="doctor" placeholder="Doctor" value={form.doctor} onChange={manejarCambio} required />
        <input type="date" name="fecha" value={form.fecha} onChange={manejarCambio} required />
        <input type="time" name="hora" value={form.hora} onChange={manejarCambio} required />
        <button type="submit">Guardar</button>
      </form>
    </div>
  );
}

export default CrearCita;
