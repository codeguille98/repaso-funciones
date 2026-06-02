import { ordenarNumeros } from "../repaso-funciones.js";

const input = document.getElementById("numeros");
const boton = document.getElementById("btnOrdenar");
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

const mostrarResultado = (html) => {
  resultado.innerHTML = html;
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

  const partes = texto.split(" ");

  const hayInvalidos = partes.some((n) => isNaN(Number(n)));

  if (hayInvalidos) {
    mostrarError("Solo se permiten números");
    return;
  }

  const array = partes.map((n) => Number(n));

  const { asc, desc } = ordenarNumeros(array);

  mostrarResultado(`
    <p>⬆️ Ascendente: ${asc.join(", ")}</p>
    <p>⬇️ Descendente: ${desc.join(", ")}</p>
  `);
});