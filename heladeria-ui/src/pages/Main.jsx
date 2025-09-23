import { useState } from "react";
import Button from "../components/btn";

export default function Main() {
  const [numero, setNumero] = useState(0);

  const sumar = () => {
    setNumero((prev) => prev + 1);
  };

  const restar = () => {
    setNumero((prev) => prev - 1);
  };

  const reiniciar = () => {
    setNumero(0);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 bg-gray-100">
      <h1 className="text-3xl font-bold text-gray-800">Página Principal</h1>
      <p className="text-lg">Valor actual: <span className="font-semibold">{numero}</span></p>

      <div className="flex gap-4">
        <Button titulo="Sumar +1" color="blue" onClick={sumar} /> 
        <Button titulo="Reiniciar" color="red" onClick={reiniciar} />
        <Button titulo="Restar -1" color="yellow" onClick={restar} />
      </div>
    </div>
  );
}
