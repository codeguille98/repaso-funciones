import { celsiusFahrenheit } from "../repaso-funciones.js";

const gradosInput = document.getElementById("grados");
const sistemaInput = document.getElementById("sistema");
const boton = document.getElementById("btnConvertir");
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

gradosInput.addEventListener("focus", limpiarResultado);
sistemaInput.addEventListener("focus", limpiarResultado);

boton.addEventListener("click", () => {
  const gradosRaw = gradosInput.value;
  const sistema = sistemaInput.value;

  if (gradosRaw.trim() === "") {
    mostrarError("Introduce un número de grados válido");
    return;
  }

  const grados = Number(gradosRaw);

  if (isNaN(grados)) {
    mostrarError("Introduce un número válido");
    return;
  }

  if (!sistema) {
    mostrarError("Selecciona un sistema de conversión");
    return;
  }

  const conversion = celsiusFahrenheit(grados, sistema);

  mostrarResultado(conversion);
});