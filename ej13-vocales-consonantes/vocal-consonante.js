import { vocalesConsonantes } from "../repaso-funciones.js";

const textoInput = document.getElementById("texto");
const boton = document.getElementById("btnAnalizar");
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

const soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

const mostrarError = (mensaje) => {
  resultado.textContent = mensaje;
  resultado.classList.remove(...okClasses);
  resultado.classList.add(...errorClasses);
};

const mostrarResultado = (html) => {
  resultado.innerHTML = html;
  resultado.classList.remove(...errorClasses);
  resultado.classList.add(...okClasses);
};

const limpiarResultado = () => {
  resultado.textContent = "";
  resultado.classList.remove(...errorClasses, ...okClasses);
};

textoInput.addEventListener("focus", limpiarResultado);

boton.addEventListener("click", () => {
  const texto = textoInput.value.trim();

  if (!texto) {
    mostrarError("Introduce un texto válido");
    return;
  }

  if (!soloLetras.test(texto)) {
    mostrarError("Solo se permiten letras");
    return;
  }

  const textoLimpio = texto.toLowerCase().replace(/\s/g, "");

  const letrasUnicas = [...new Set(textoLimpio)];

  const { vocales, consonantes } = vocalesConsonantes(
    letrasUnicas.join("")
  );

  mostrarResultado(`
    <p>🔵 Vocales: ${vocales}</p>
    <p>🟣 Consonantes: ${consonantes}</p>
  `);
});