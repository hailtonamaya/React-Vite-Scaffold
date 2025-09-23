import React from "react";

const Button = ({ titulo, color = "blue", onClick }) => {
  // Mapear colores a estilos CSS
  const colorStyles = {
    blue: { backgroundColor: "#3b82f6", color: "white" },
    red: { backgroundColor: "#ef4444", color: "white" },
    yellow: { backgroundColor: "#facc15", color: "black" },
  };

  return (
    <button
      style={{
        padding: "8px 16px",
        borderRadius: "6px",
        border: "none",
        cursor: "pointer",
        ...colorStyles[color],
      }}
      onClick={onClick}
    >
      {titulo}
    </button>
  );
};

export default Button;
