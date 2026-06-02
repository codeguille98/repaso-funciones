import { mailValido } from "../repaso-funciones.js";

const emailInput = document.getElementById("email");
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

emailInput.addEventListener("focus", limpiarResultado);

boton.addEventListener("click", () => {
  const email = emailInput.value.trim();

  if (!email) {
    mostrarError("Introduce un email válido");
    return;
  }

  if (!mailValido(email)) {
    mostrarError("Formato de email inválido");
    return;
  }

  mostrarResultado("✅ Email válido");
});