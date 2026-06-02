import { numAleatorio } from "../repaso-funciones.js";

const boton = document.getElementById("btnGenerar");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", () => {
  const numero = numAleatorio();
  resultado.textContent = numero;
});