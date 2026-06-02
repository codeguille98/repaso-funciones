import { palabraRepetida } from "../repaso-funciones.js";

const textoInput = document.getElementById("texto");
const palabraInput = document.getElementById("palabra");
const boton = document.getElementById("btnContar");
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

const soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ]+$/;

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
palabraInput.addEventListener("focus", limpiarResultado);

boton.addEventListener("click", () => {
  const texto = textoInput.value.trim();
  const palabra = palabraInput.value.trim();

  if (!texto || !palabra) {
    mostrarError("Introduce texto y palabra válida");
    return;
  }

  if (!soloLetras.test(palabra)) {
    mostrarError("La palabra solo puede contener letras");
    return;
  }

  const cantidad = palabraRepetida(texto, palabra);

  mostrarResultado(`La palabra "${palabra}" aparece ${cantidad} veces`);
});