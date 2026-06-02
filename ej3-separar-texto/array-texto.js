import { arrayTexto } from "../repaso-funciones.js";

const textoInput = document.getElementById("texto");
const separadorInput = document.getElementById("separador");
const boton = document.getElementById("btnSeparar");
const resultado = document.getElementById("resultado");

const mostrarError = (mensaje) => {
  resultado.textContent = mensaje;

  resultado.classList.add(
    "bg-red-200",
    "px-3",
    "py-1",
    "rounded-full",
    "text-sm",
    "font-medium",
    "text-center"
  );
};

textoInput.addEventListener("focus", () => {
  resultado.textContent = "";

  resultado.classList.remove(
    "bg-red-200",
    "px-3",
    "py-1",
    "rounded-full",
    "text-sm",
    "font-medium",
    "text-center"
  );
});

boton.addEventListener("click", () => {
  let texto = textoInput.value;
  let separador = separadorInput.value;

  
  if (!texto && !separador) {
    mostrarError("¡Debes indicar un texto y un separador!");
    return;
  }

  if (!separador) {
    mostrarError("¡Debes indicar un separador!");
    return;
  }

  if (!texto) {
    mostrarError("¡Debes indicar un texto!");
    return;
  }

  if (separador.toLowerCase() === "espacio") {
    separador = " ";
  }

  const array = arrayTexto(texto, separador);

  resultado.innerHTML = "";

  array.forEach((palabra) => {
    const span = document.createElement("span");

    span.textContent = palabra;

    span.classList.add(
      "inline-block",
      "bg-gray-200",
      "text-center",
      "px-3",
      "py-1",
      "rounded-full",
      "text-sm",
      "font-medium"
    );

    resultado.appendChild(span);
  });

  textoInput.value = "";
  separadorInput.value = "";
});