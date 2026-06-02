import { binarioDecimal } from "../repaso-funciones.js";

const numeroInput = document.getElementById("numero");
const baseInput = document.getElementById("base");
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

numeroInput.addEventListener("focus", limpiarResultado);
baseInput.addEventListener("focus", limpiarResultado);

boton.addEventListener("click", () => {
  const numero = numeroInput.value.trim();
  const baseRaw = baseInput.value.trim();

  if (!numero || !baseRaw) {
    mostrarError("Introduce un número y una base válidos");
    return;
  }

  const base = Number(baseRaw);

  if (isNaN(base)) {
    mostrarError("La base debe ser un número válido");
    return;
  }

  if (base === 2 && /[^01]/.test(numero)) {
    mostrarError("En binario solo se permiten 0 y 1");
    return;
  }

  mostrarResultado(binarioDecimal(numero, base));
});