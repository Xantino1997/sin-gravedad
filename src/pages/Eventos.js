import React, { useEffect, useState } from "react";

const Eventos = () => {
  const [eventos, setEventos] = useState([]);

  useEffect(() => {
    const fetchEventos = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/eventos");
        if (!res.ok) throw new Error("Error en la petición");
        const data = await res.json();
        setEventos(data);
      } catch (error) {
        console.error("Error cargando eventos", error);
      }
    };

    fetchEventos();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Eventos</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {eventos.map((e, i) => (
          <div key={i} className="border p-4 rounded shadow">
            <h2 className="font-bold text-lg">{e.titulo}</h2>
            <p>{e.descripcion}</p>
            <p><strong>Día:</strong> {e.dia}/{e.mes}</p>
            <p><strong>Horario:</strong> {e.horario}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Eventos;
