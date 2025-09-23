import React from "react";

const Button = ({ titulo, color = "blue", onClick }) => {
  const baseStyle =
    "px-4 py-2 rounded-2xl font-semibold text-white shadow-md transition-transform transform hover:scale-105 focus:outline-none";

  const colorClasses = {
    blue: "bg-blue-500 hover:bg-blue-600",
    green: "bg-green-500 hover:bg-green-600",
    red: "bg-red-500 hover:bg-red-600",
    purple: "bg-purple-500 hover:bg-purple-600",
    gray: "bg-gray-500 hover:bg-gray-600",
  };

  return (
    <button className={`${baseStyle} ${colorClasses[color]}`} onClick={onClick}>
      {titulo}
    </button>
  );
};

export default Button;
