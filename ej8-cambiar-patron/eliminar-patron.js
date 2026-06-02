import { eliminarPatron } from "../repaso-funciones.js";

const textoInput = document.getElementById("texto");
const patronInput = document.getElementById("patron");
const boton = document.getElementById("btnEliminar");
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
patronInput.addEventListener("focus", limpiarResultado);

boton.addEventListener("click", () => {
  const texto = textoInput.value.trim();
  const patron = patronInput.value.trim();

  if (!texto || !patron) {
    mostrarError("Introduce texto y patrón válido");
    return;
  }

  if (!soloLetras.test(patron)) {
    mostrarError("El patrón solo puede contener letras");
    return;
  }

  const limpio = eliminarPatron(texto, patron);

  mostrarResultado(limpio);
});