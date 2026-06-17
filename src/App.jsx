import { useState } from "react";
import personajes from "./data/personajes";
import Tarjeta from "./components/Tarjeta";

function App() {

  const [personajeSeleccionado, setPersonajeSeleccionado] = useState(null);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🎮 Personajes de Videojuego</h1>

      <div>
        {personajes.map((personaje, index) => (
          <button
            key={index}
            onClick={() => setPersonajeSeleccionado(personaje)}
            style={{
              margin: "10px",
              padding: "10px",
              cursor: "pointer",
            }}
          >
            {personaje.nombre}
          </button>
        ))}
      </div>

      <Tarjeta personaje={personajeSeleccionado} />
    </div>
  );
}

export default App;
