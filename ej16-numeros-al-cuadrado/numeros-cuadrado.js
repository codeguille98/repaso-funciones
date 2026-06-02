import { arrayNumerico } from "../repaso-funciones.js";

const input = document.getElementById("array");
const boton = document.getElementById("btnCalcular");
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

input.addEventListener("focus", limpiarResultado);

boton.addEventListener("click", () => {
  const texto = input.value.trim();

  if (!texto) {
    mostrarError("Introduce números separados por espacio");
    return;
  }

  const array = texto.split(" ").map((n) => Number(n));

  if (array.some((n) => isNaN(n))) {
    mostrarError("Solo se permiten números");
    return;
  }

  const resultadoArray = arrayNumerico(array);

  mostrarResultado(resultadoArray.join(", "));
});