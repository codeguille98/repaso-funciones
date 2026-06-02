import { añosHastaHoy } from "../repaso-funciones.js";

const fechaInput = document.getElementById("fecha");
const boton = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

const hoy = new Date();
const yyyy = hoy.getFullYear();
const mm = String(hoy.getMonth() + 1).padStart(2, "0");
const dd = String(hoy.getDate()).padStart(2, "0");

fechaInput.max = `${yyyy}-${mm}-${dd}`;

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

fechaInput.addEventListener("focus", limpiarResultado);

boton.addEventListener("click", () => {
  const fechaValue = fechaInput.value.trim();

  if (!fechaValue) {
    mostrarError("Selecciona una fecha válida");
    return;
  }

  const fecha = new Date(fechaValue);

  if (isNaN(fecha.getTime())) {
    mostrarError("La fecha no es válida");
    return;
  }

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  fecha.setHours(0, 0, 0, 0);

  if (fecha > hoy) {
    mostrarError("No puedes seleccionar una fecha futura");
    return;
  }

  const años = añosHastaHoy(fecha);

  mostrarResultado(`Han pasado ${años} años`);
});