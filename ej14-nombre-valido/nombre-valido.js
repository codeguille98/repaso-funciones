import { nombreValido } from "../repaso-funciones.js";

const nombreInput = document.getElementById("nombre");
const boton = document.getElementById("btnValidar");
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

nombreInput.addEventListener("focus", limpiarResultado);

boton.addEventListener("click", () => {
  const nombre = nombreInput.value;

  if (!nombre.trim()) {
    mostrarError("Introduce un nombre válido");
    return;
  }

  if (!nombreValido(nombre)) {
    mostrarError(
      "El nombre solo puede contener letras, espacios y apóstrofes"
    );
    return;
  }

  mostrarResultado("✅ Nombre válido");
});