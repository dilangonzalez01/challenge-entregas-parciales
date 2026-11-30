import { useState, useEffect } from 'react';
import { ListaSimple } from './estructuras/ListaSimple.js'; 
import { ListaDoble } from './estructuras/ListaDoble.js';
import { ListaCircular } from './estructuras/ListaCircular.js';
import { ListaCircularDoble } from './estructuras/ListaCircularDoble.js';

let colaPacientes = new ListaSimple();
let historial = new ListaDoble();
let medicos = new ListaCircular();
let comite = new ListaCircularDoble();


medicos.agregar("Dr. Carlos Vega");
medicos.agregar("Dra. Ana Torres");
medicos.agregar("Dr. Luis Martínez");

comite.agregar("Director Franco Gómez");
comite.agregar("Subdirectora María Pérez");

function App() {

  const [medicoTurno, setMedicoTurno] = useState(medicos.obtenerActual());
  const [nombrePaciente, setNombrePaciente] = useState("");
  const [nombreDirectivo, setNombreDirectivo] = useState("");
  const [refrescar, setRefrescar] = useState(false); // variable para forzar que la pantalla cambie

  
  useEffect(() => {
    const tiempo = setInterval(() => {
      let siguiente = medicos.rotar();
      setMedicoTurno(siguiente);
    }, 10000);
    return () => clearInterval(tiempo);
  }, []);

  function botonAgregarPaciente() {
    if (nombrePaciente !== "") {
      colaPacientes.agregar(nombrePaciente);
      setNombrePaciente("");
      setRefrescar(!refrescar); 
    }
  }

  function botonAtender() {
    let paciente = colaPacientes.atender();
    
    if (paciente !== null) {
      let fecha = new Date();
    
      let horaActual = fecha.getHours() + ":" + fecha.getMinutes(); 
      
      let datos = {
        paciente: paciente,
        medico: medicoTurno,
        hora: horaActual
      };
      
      historial.agregar(datos);
      setRefrescar(!refrescar);
    } else {
      alert("No hay pacientes en la fila");
    }
  }

  function botonAgregarComite() {
    if (nombreDirectivo !== "") {
      comite.agregar(nombreDirectivo);
      setNombreDirectivo("");
      setRefrescar(!refrescar);
    }
  }

  
  return (
    <div>
      <center>
        <h1>Clínica - Parcial</h1>
      </center>
      
      <div style={{ backgroundColor: 'lightblue', padding: '10px' }}>
        <h3>Médico actual: {medicoTurno} (Cambia cada 10 seg)</h3>
      </div>
      <br/>

      <div>
        <h2>1. Pacientes en Fila</h2>
        <input 
          type="text" 
          value={nombrePaciente} 
          onChange={(e) => setNombrePaciente(e.target.value)} 
        />
        <button onClick={botonAgregarPaciente}>Agregar</button>
        <button onClick={botonAtender}>Atender Siguiente</button>
        
        <ul>
          {colaPacientes.obtenerArreglo().map((p, index) => (
            <li key={index}>{p}</li>
          ))}
        </ul>
      </div>

      <hr/>

      <div>
        <h2>2. Comité de la Clínica</h2>
        <input 
          type="text" 
          value={nombreDirectivo} 
          onChange={(e) => setNombreDirectivo(e.target.value)} 
        />
        <button onClick={botonAgregarComite}>Agregar Directivo</button>
        
        <ul>
          {comite.obtenerArreglo().map((m, index) => (
            <li key={index}>{m}</li>
          ))}
        </ul>
      </div>

      <hr/>

      <div>
        <h2>3. Historial de Atenciones</h2>
        <table border="1" width="100%">
          <thead>
            <tr>
              <th>Nombre Paciente</th>
              <th>Médico Asignado</th>
              <th>Hora</th>
            </tr>
          </thead>
          <tbody>
            {historial.obtenerArreglo().map((reg, index) => (
              <tr key={index}>
                <td>{reg.paciente}</td>
                <td>{reg.medico}</td>
                <td>{reg.hora}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;