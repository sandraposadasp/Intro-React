function Tarjeta() {
  // Definimos la información estática de la tarjeta
  const nombre = "Sandra Posada Poot";
  const profesion = "Psicóloga especializada en Diseño Multimedia y Tecnologías emergentes. CEO en Imaginatoons";
  const mensaje = "¡Bienvenido a mi Empresa!";

  // Retornamos el JSX que representa la tarjeta
  return (
    <div style={{ border: '5px solid #ee791a', padding: '20px', width: '300px', textAlign: 'center', backgroundColor: "lightblue", color: "#333"}}>
      {/* JSX permite incrustar variables en HTML utilizando llaves {} */}
      <h2>{nombre}</h2>
      <h4>{profesion}</h4>
      <p>{mensaje}</p>
    </div>
  );
}

export default Tarjeta;