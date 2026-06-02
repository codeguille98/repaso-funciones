import { repetirTexto } from "../repaso-funciones.js";

const textoInput = document.getElementById("texto");
const vecesInput = document.getElementById("veces");
const boton = document.getElementById("btnRepetir");
const resultado = document.getElementById("resultado");

const errorClasses = [
  "bg-red-200",
  "px-3",
  "py-1",
  "rounded-full",
  "text-sm",
  "font-medium",
  "text-center"
];

const okClasses = [
  "bg-gray-200",
  "px-3",
  "py-1",
  "rounded-full",
  "text-sm",
  "font-medium",
  "text-center"
];

const mostrarError = (mensaje) => {
  resultado.textContent = mensaje;

  resultado.classList.remove(...okClasses);
  resultado.classList.add(...errorClasses);
};

const mostrarResultado = (mensaje) => {
  resultado.textContent = mensaje;

  resultado.classList.remove(...errorClasses);
  resultado.classList.add(...okClasses);
};

const limpiarResultado = () => {
  resultado.textContent = "";
  resultado.classList.remove(...errorClasses, ...okClasses);
};

textoInput.addEventListener("focus", limpiarResultado);
vecesInput.addEventListener("focus", limpiarResultado);

boton.addEventListener("click", () => {
  const texto = textoInput.value;
  const vecesRaw = vecesInput.value;

  if (
    !texto ||
    vecesRaw.trim() === "" ||
    isNaN(Number(vecesRaw))
  ) {
    mostrarError("Introduce texto y un número válido");
    return;
  }

  const veces = Number(vecesRaw);

  const repetido = repetirTexto(texto + " ", veces);

  mostrarResultado(repetido);
});