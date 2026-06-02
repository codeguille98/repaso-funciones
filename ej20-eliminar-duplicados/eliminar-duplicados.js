import { eliminarDuplicados } from "../repaso-funciones.js";

const input = document.getElementById("array");
const boton = document.getElementById("btnLimpiar");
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

const mostrarResultado = () => {
  resultado.innerHTML = "";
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
    mostrarError("Introduce valores separados por comas");
    return;
  }

  const array = texto.split(",").map((e) => e.trim());

  const hayInvalidos = array.every((e) => e === "");

  if (hayInvalidos) {
    mostrarError("Introduce valores válidos");
    return;
  }

  const valores = array.map((e) => {
    if (e === "true") return true;
    if (e === "false") return false;
    if (e !== "" && !isNaN(e)) return Number(e);
    return e;
  });

  const limpio = eliminarDuplicados(valores);

  mostrarResultado();

  limpio.forEach((item) => {
    const span = document.createElement("span");
    span.textContent = item;
    span.className = "bg-gray-200 px-3 py-1 rounded";

    resultado.appendChild(span);
  });
});