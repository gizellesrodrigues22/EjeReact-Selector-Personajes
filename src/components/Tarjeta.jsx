function Tarjeta({ personaje }) {
  // Si no hay personaje seleccionado
  if (!personaje) {
    return <h2>👉 Selecciona un personaje</h2>;
  }

  return (
    <div
      style={{
        border: "2px solid black",
        padding: "20px",
        marginTop: "20px",
        borderRadius: "10px",
        width: "300px",
      }}
    >
      <h1>{personaje.emoji}</h1>

      <h2>{personaje.nombre}</h2>

      <p>
        <strong>Arma:</strong> {personaje.arma}
      </p>

      <p>
        <strong>Ataque:</strong> {personaje.ataque}
      </p>

      <p>
        <strong>Energía:</strong> {personaje.energia}
      </p>

      {/* Barra de energía */}
      <div
        style={{
          backgroundColor: "#ccc",
          width: "100%",
          height: "20px",
          borderRadius: "10px",
        }}
      >
        <div
          style={{
            backgroundColor: "green",
            width: `${personaje.energia}%`,
            height: "100%",
            borderRadius: "10px",
          }}
        ></div>
      </div>
    </div>
  );
}

export default Tarjeta;