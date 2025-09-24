import { useState, useEffect } from "react";
import Button from "../components/btn";

export default function Helados() {
  const [formData, setFormData] = useState({
    nombre: "",
    precio: "",
    sku: "",
    tipo: "galleta waffle",
  });

  const [helados, setHelados] = useState([]);

  const cargarHelados = async () => {
    try {
      const res = await fetch("http://localhost:3000/helados");
      const data = await res.json();
      setHelados(data);
    } catch (err) {
      console.error("Error al obtener helados:", err);
    }
  };

  useEffect(() => {
    cargarHelados();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const agregarHelado = async (e) => {
    e.preventDefault();

    if (!formData.nombre || !formData.precio || !formData.sku) {
      alert("Por favor completa todos los campos");
      return;
    }

    try {
      const enviarData = {
        ...formData,
        precio: Number(formData.precio), 
      };

      const response = await fetch("http://localhost:3000/helados/crear", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enviarData),
      });

      if (!response.ok) {
        const error = await response.json();
        alert(error.error || "Error al agregar helado");
        return;
      }

      await cargarHelados();

      setFormData({ nombre: "", precio: "", sku: "", tipo: "galleta waffle" });
    } catch (error) {
      console.error("Error en la petición:", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 bg-gray-100 p-6">
      <h1 className="text-2xl font-bold text-gray-800">Gestión de Helados</h1>

      <form
        onSubmit={agregarHelado}
        className="bg-white shadow-md rounded-lg p-6 w-full max-w-md flex flex-col gap-4"
      >
        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={formData.nombre}
          onChange={handleChange}
          className="border rounded p-2"
        />
        <input
          type="number"
          name="precio"
          placeholder="Precio"
          value={formData.precio}
          onChange={handleChange}
          className="border rounded p-2"
        />
        <input
          type="text"
          name="sku"
          placeholder="SKU"
          value={formData.sku}
          onChange={handleChange}
          className="border rounded p-2"
        />
        <select
          name="tipo"
          value={formData.tipo}
          onChange={handleChange}
          className="border rounded p-2"
        >
          <option value="galleta waffle">Galleta Waffle</option>
          <option value="vaso">Vaso</option>
        </select>

        <div className="flex justify-between gap-2">
          <Button
            titulo="Agregar"
            onClick={agregarHelado}
            color="blue"
          />
          <Button
            titulo="Ver"
            onClick={cargarHelados}
            color="red"
          />
        </div>
      </form>

      <div className="w-full max-w-md">
        <h2 className="text-xl font-semibold mb-2">Helados guardados:</h2>
        {helados.length === 0 ? (
          <p className="text-gray-600">No hay helados aún</p>
        ) : (
          <ul className="space-y-2">
            {helados.map((h, index) => (
              <li
                key={index}
                className="border rounded p-3 bg-white shadow-sm"
              >
                <p><span className="font-bold">Nombre:</span> {h.nombre}</p>
                <p><span className="font-bold">Precio:</span> ${h.precio}</p>
                <p><span className="font-bold">SKU:</span> {h.sku}</p>
                <p><span className="font-bold">Tipo:</span> {h.tipo}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
