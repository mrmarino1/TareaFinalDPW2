import { useState, useEffect } from "react";
import "./Coleccion.css";

const Coleccion = () => {
  const [nombre, setNombre] = useState("");
  const [seleccion, setSeleccion] = useState("");
  const [posicion, setPosicion] = useState("");
  const [titulo, setTitulo] = useState("");
  const [figuritas, setFiguritas] = useState([
    {
      nombre: "Lionel Messi",
      seleccion: "Argentina",
      posicion: "Delantero",
      cromado: true,
    },
    {
      nombre: "Neymar Jr.",
      seleccion: "Brasil",
      posicion: "Delantero",
      cromado: false,
    },
    {
      nombre: "Kylian Mbappé",
      seleccion: "Francia",
      posicion: "Delantero",
      cromado: true,
    },
    {
      nombre: "Lamine Yamal",
      seleccion: "España",
      posicion: "Extremo",
      cromado: false,
    },
    {
      nombre: "Cristiano Ronaldo",
      seleccion: "Portugal",
      posicion: "Delantero",
      cromado: true,
    },
  ]);
  useEffect(() => {
    const texto = "⚽ Mi Colección de Figuritas";

    let i = 0;

    const intervalo = setInterval(() => {
      setTitulo(texto.substring(0, i + 1));
      i++;

      if (i === texto.length) {
        clearInterval(intervalo);
      }
    }, 100);

    return () => clearInterval(intervalo);
  }, []);
  const agregarFigurita = (e) => {
    e.preventDefault();

    if (
      nombre.trim() === "" ||
      seleccion.trim() === "" ||
      posicion.trim() === ""
    ) {
      return;
    }

    const nuevaFigurita = {
      nombre,
      seleccion,
      posicion,
      cromado: false,
    };

    setFiguritas([...figuritas, nuevaFigurita]);

    setNombre("");
    setSeleccion("");
    setPosicion("");
  };

  const cambiarCromado = (index) => {
    const nuevasFiguritas = [...figuritas];

    nuevasFiguritas[index].cromado = !nuevasFiguritas[index].cromado;

    setFiguritas(nuevasFiguritas);
  };

  return (
    <div className="fondo-coleccion">
      <div className="container py-4">
        <h1 className="titulo-coleccion">{titulo}</h1>

        <div className="contador">Total de figuritas: {figuritas.length}</div>

        <form className="formulario-coleccion" onSubmit={agregarFigurita}>
          <div className="mb-3">
            <label className="form-label">Nombre del Jugador</label>

            <input
              type="text"
              className="form-control"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Selección</label>

            <input
              type="text"
              className="form-control"
              value={seleccion}
              onChange={(e) => setSeleccion(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Posición</label>

            <input
              type="text"
              className="form-control"
              value={posicion}
              onChange={(e) => setPosicion(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-agregar">
            Agregar Figurita
          </button>
        </form>

        <hr className="separador" />

        <div className="row">
          {figuritas.map((f, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div
                className={`card card-figurita ${
                  f.cromado ? "figurita-cromada" : ""
                }`}
              >
                <div className="card-body">
                  <h4>{f.nombre}</h4>

                  <p>
                    <strong>Selección:</strong> {f.seleccion}
                  </p>

                  <p>
                    <strong>Posición:</strong> {f.posicion}
                  </p>

                  <div className="text-center mb-3">
                    {f.cromado ? (
                      <span className="badge-cromado">✨ CROMADO</span>
                    ) : (
                      <span className="badge-normal">NORMAL</span>
                    )}
                  </div>

                  <div className="text-center">
                    <button
                      className={
                        f.cromado
                          ? "btn btn-danger btn-cromado"
                          : "btn btn-warning btn-cromado"
                      }
                      onClick={() => cambiarCromado(index)}
                    >
                      {f.cromado ? "Quitar Cromado" : "Hacer Cromado"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Coleccion;
