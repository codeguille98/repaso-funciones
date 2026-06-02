
// EJ1 CONTAR CARACTERES

export const contarCaracteres = texto => texto.length;

// console.log(contarCaracteres("hola"))

//EJ2  Programa una función que te devuelva el texto recortado según el número de caracteres indicados, pe. miFunción("Hola Mundo", 4) devolverá "Hola"

export const textoRecortado = (string, caracteres) => string.slice(0, caracteres);

// console.log(textoRecortado("Hola Munod", 4))

//ej3 Programa una función que dada una String te devuelva un Array de textos separados por cierto caracter, pe. miFuncion('hola que tal', ' ') devolverá ['hola', 'que', 'tal']

export const arrayTexto = (string, caracter) => string.split(caracter);



//console.log(arrayTextos('hola que tal', ' '))

//ej4 Programa una función que repita un texto X veces, pe. miFuncion('Hola Mundo', 3) devolverá Hola Mundo Hola Mundo Hola Mundo

export const repetirTexto = (string, repeticiones) => string.repeat(repeticiones);

// console.log(repetirTexto('hola ', 3))


//ej5 Programa una función que invierta las palabras de una cadena de texto, pe. miFuncion("Hola Mundo") devolverá "odnuM aloH"

export const invertirString = string => string.split("").reverse().join("");

// console.log(invertirString("hola mundo"))

//ej6 Programa una función para contar el número de veces que se repite una palabra en un texto largo, pe. miFuncion("hola mundo adios mundo", "mundo") devolverá 2

export const palabraRepetida = (texto, palabra) =>texto.toLowerCase().split(/\W+/).filter(p => p === palabra.toLowerCase()).length;

// console.log(palabraRepetida("hola mundo hola", "hola")); 
// ctrl shift J en google


// ej7 Programa una función que valide si una palabra o frase dada, es un palíndromo (que se lee igual en un sentido que en otro), pe. mifuncion("Salas") devolverá true

export const palindromo = string => {

 const invertida = string.split("").reverse().join("");  
    return string === invertida;

};

// console.log(palindromo("salas"));

// ej 8 Programa una función que elimine cierto patrón de caracteres de un texto dado, pe. miFuncion("xyz1, xyz2, xyz3, xyz4 y xyz5", "xyz") devolverá "1, 2, 3, 4 y 5

export const eliminarPatron = (string, pattern) => string.replaceAll(pattern, "");
//console.log(eliminarPatron("xyz1, xyz2, xyz3, xyz4, xyz5", "xyz")); 

    

// ej 9 Programa una función que obtenga un numero aleatorio entre 501 y 600. ver el siguiente enlace

export const numAleatorio = () => Math.floor(Math.random()*(100)+501)

console.log(numAleatorio())

//ej10 Programa una función para convertir grados Celsius a Fahrenheit y viceversa, pe. miFuncion(0,"C") devolverá 32°F

export const celsiusFahrenheit = (grados, sistema) => {
  if (sistema === "C") {
    return `${(grados * 9/5) + 32}°F`;
  }else if (sistema === "F") {
    return `${(grados - 32) * 5/9}°C`;
  }else{
    return "Sistema inválido";
  }
};

// console.log(celsiusFahrenheit(0,"C"))

 //Presiona la tecla Alt y escribe 0176 en el teclado numérico (luego escribe la letra C).
/* 
    (grados * 9/5) + 32 a faren

    (grados -32) * 5/9 a celsius */




//ej11 Programa una función para convertir números de base binaria a decimal y viceversa, pe. miFuncion(100,2) devolverá 4 base 10

export const binarioDecimal = (numero, base) => {
    if (base === 2) {

        let bin = String(numero);
        let resultado = 0;

        for (let i = 0; i < bin.length; i++) {
            resultado = resultado * 2 + Number(bin[i]);
        }

        return resultado  + " base 10";

    } else if (base === 10) {
        let num = numero;
        let restos = [];

        while (num > 0) {
            restos.push(num % 2);   
            num = Math.floor(num / 2); 
        }

        let binario = restos.reverse().join("");

        return binario + " base 2";
    }

    
}; // console.log(binarioDecimal(45, 10));




//ej12 Programa una función que dada una fecha válida determine cuantos años han pasado hasta el día de hoy, pe. miFuncion(new Date(1984,4,23)) devolverá 41 años (en 2026). Objeto fecha7


export const añosHastaHoy = fecha => {
    const hoy = new Date();

    let años = hoy.getFullYear() - fecha.getFullYear();

    const mesActual = hoy.getMonth();
    const diaActual = hoy.getDate();

    const mesNacimiento = fecha.getMonth();
    const diaNacimiento = fecha.getDate();

    // Si aún no ha llegado el cumpleaños este año, restamos 1
    if (
        mesActual < mesNacimiento ||
        (mesActual === mesNacimiento && diaActual < diaNacimiento)
    ) {
        años--;
    }

    return años;
};

// console.log(`${añosHastaHoy(new Date(1984,4,23))} años (en ${new Date().getFullYear()})`);


//ej 13 Programa una función que dada una cadena de texto cuente el número de vocales y consonantes, pe. miFuncion("Hola Mundo") devuelva Vocales: 4, Consonantes: 5

export const vocalesConsonantes = texto => {
  texto = texto.toLowerCase();

  const vocales = texto.match(/[aeiouáéíóú]/g)?.length || 0;
  const consonantes = texto.match(/[bcdfghjklmnñpqrstvwxyz]/g)?.length || 0;

  return { vocales, consonantes };
};

// console.log(vocalesConsonantes("hola mundo"));



//ej 14 Programa una función que valide que un texto sea un nombre válido, entendiéndose por valido que tenga sólo letras y apóstrofes, pe. miFuncion("Anita de la Rosa D'Onoffrio ") devolverá verdadero

export const nombreValido = string =>  /^[a-zA-ZáéíóúÁÉÍÓÚñÑ'\s]+$/.test(string.trim());

//console.log(nombreValido("Anita de la Rosa D'Onoffrio "));



//ej15 Programa una función que valide que un texto sea un email válido, pe. miFuncion("pato_lucas@outlook.es") devolverá verdadero

export const mailValido = email => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

// console.log(mailValido("pato_lucasoutlook.es"))


//ej 16 Programa una función que dado un array numérico devuelve otro array con los números elevados al cuadrado, pe. mi_funcion([1, 4, 5]) devolverá [1, 16, 25]

export const arrayNumerico = array =>
  array
    .filter(n => typeof n === "number" && !isNaN(n))
    .map(n => n ** 2);

// console.log(arrayNumerico([1, 4, 5, "cabra"]))


// ej17 Programa una función que dado un array devuelva el número mas alto y el más bajo de dicho array, pe. miFuncion([1, 4, 5, 99, -60]) devolverá [99, -60]

export const arrayMaxMin = numeros  => [Math.max(...numeros), Math.min(...numeros)]

// console.log(arrayMaxMin([1, 4, 5,90,445]))



//ej 18 Programa una función que dado un array de números devuelva un objeto con 2 arreglos en el primero almacena los números pares y en el segundo los impares, pe. miFuncion([1,2,3,4,5,6,7,8,9,0]) devolverá {pares: [2,4,6,8,0], impares: [1,3,5,7,9]}

export const paresImpares = numeros => (
    {
  pares: numeros.filter(n => n % 2 === 0),
  impares: numeros.filter(n => n % 2 !== 0)
}
);

// console.log(paresImpares([1,2,3,4,5,6,7,8,9,0]))




//ej 19 Programa una función que dado un arreglo de números devuelva un objeto con dos arreglos, el primero tendrá los numeros ordenados en forma ascendente y el segundo de forma descendiente, 
// pe. miFuncion([7, 5,7,8,6]) devolverá { asc: [5,6,7,7,8], desc: [8,7,7,6,5] }

export const ordenarNumeros = numeros  => {
  const asc = [...numeros].sort((a, b) => a - b);
  const desc = [...numeros].sort((a, b) => b - a);

  return {
    asc,desc
  };
};

/*  console.log(ordenarNumeros([7, 5, 7, 8, 6])); */







// ej 20 Programa una función que dado un arreglo de elementos, elimine los duplicados, pe. miFuncion(["x", 10, "x", 2, "10", 10, true, true]) devolverá ["x", 10, 2, "10", true]

export const eliminarDuplicados = array => {
  const resultado = [];

  for (let elemento of array) {
    if (!resultado.includes(elemento)) {
      resultado.push(elemento);
    }
  }

  return resultado;
};

// console.log(eliminarDuplicados(["x", 10, "x", 2, "10", 10, true, true]));




//ej 21 Programa una función que dado un arreglo de números obtenga el promedio, pe. promedio([9,8,7,6,5,4,3,2,1,0]) devolverá 4.5

export const promedio = numeros => {

  if (numeros.length === 0) return 0; 
  const suma = numeros.reduce((acumulador, valorActual) => acumulador + valorActual, 0);
  return suma / numeros.length;

}

/* console.log(promedio([9,8,7,6,5,4,3,2,1,0])); */
