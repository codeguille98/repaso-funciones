import { textoRecortado } from "../repaso-funciones.js";

const textoInput = document.getElementById("texto");
const cantidadInput = document.getElementById("cantidad");
const boton = document.getElementById("btnRecortar");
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



const mostrarError = mensaje => {
  resultado.textContent = mensaje

  resultado.classList.remove(...okClasses);
  resultado.classList.add(...errorClasses);

}



const mostrarResultado = mensaje => {

  resultado.textContent = mensaje;

  resultado.classList.remove(...errorClasses);
  resultado.classList.add(...okClasses);


}

const limpiarResultado = () => {

  resultado.textContent = "";
  resultado.classList.remove(...errorClasses, ...okClasses);

}

textoInput.addEventListener("focus", limpiarResultado);
cantidadInput.addEventListener("focus", limpiarResultado);



boton.addEventListener("click", () => {
  const texto = textoInput.value;
  const cantidadRaw = cantidadInput.value;

  
  if (
    !texto ||
    cantidadRaw.trim() === "" ||
    isNaN(Number(cantidadRaw))
  ) {
    mostrarError("Introduce texto y un número válido");
    return;
  }

  const cantidad = Number(cantidadRaw);

  const recortado = textoRecortado(texto, cantidad);

  mostrarResultado(recortado);
});