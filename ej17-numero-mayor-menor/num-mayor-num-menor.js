import { arrayMaxMin } from "../repaso-funciones.js";

const input = document.getElementById("numeros");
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
    mostrarError("Introduce números separados por espacios");
    return;
  }

  const partes = texto.split(" ");

  const hayInvalidos = partes.some((valor) => isNaN(Number(valor)));

  if (hayInvalidos) {
    mostrarError("Solo se permiten números");
    return;
  }

  const array = partes.map((n) => Number(n));

  const [max, min] = arrayMaxMin(array);

  mostrarResultado(`Máximo: ${max} | Mínimo: ${min}`);
});