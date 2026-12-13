// ==========================================================
// CLASE 04 - ARRAYS
// ==========================================================
// El script sigue el mismo orden que las filminas (Filminas04.html).
// Cada sección indica con 📽️ qué filmina acompaña.
//
//   0. Repaso Clase 03: funciones y scope
//
//   MÓDULO 01: ARRAYS, LISTA DE ELEMENTOS
//   1. ¿Qué es un array?                         📽️ 03
//   2. Índices y la propiedad .length            📽️ 04
//   3. Índice vs. cantidad total                 📽️ 05
//   4. Acceso y modificación por índice          📽️ 06
//
//   MÓDULO 02: MÉTODOS
//   5. push y pop                                📽️ 09
//   6. unshift y shift                           📽️ 10 y 11
//   7. includes e indexOf                        📽️ 12
//   8. sort, reverse y join                      📽️ 13
//   9. splice                                    📽️ 14 y 15
//
//   MÓDULO 03: RECORRER ARRAYS
//   10. El for clásico                           📽️ 19
//   11. for...of                                 📽️ 20
//   12. Arrays anidados                          📽️ 21
//   13. Recorrer arrays anidados                 📽️ 22
//   14. Errores comunes con arrays anidados      📽️ 23
//   15. Práctica en vivo                         📽️ 24
//   16. Todo junto: mini simulador (Pre-Entrega 4) 📽️ 25
// ==========================================================


// ==========================================================
// 0. REPASO CLASE 03: FUNCIONES Y SCOPE
// ==========================================================
/*
  ¿QUÉ ES UNA FUNCIÓN?
  Es un bloque de código con nombre que hace una tarea puntual. La
  escribimos UNA vez y la usamos (la "llamamos") todas las veces que
  queramos. Así evitamos repetir código: si hay que cambiar algo, se
  cambia en un solo lugar.

  Tiene dos momentos:
    1) DECLARARLA: le damos nombre y escribimos qué hace.
    2) LLAMARLA (invocarla): la ejecutamos escribiendo su nombre + ().
       Si solo la declaramos y nunca la llamamos, no pasa nada.

    function nombreDeLaFuncion(parametro1, parametro2) {
      // instrucciones
      return resultado
    }
    nombreDeLaFuncion(argumento1, argumento2)

  PARÁMETROS Y ARGUMENTOS
  - Parámetros: las variables que aparecen entre () al DECLARAR. Son
    "espacios vacíos" que la función espera recibir.
  - Argumentos: los valores reales que le pasamos al LLAMARLA. Llenan
    esos espacios, en el mismo orden.
  - Si nos olvidamos de pasar un argumento, ese parámetro vale undefined.

  RETURN
  - return DEVUELVE un resultado a quien llamó la función, para poder
    guardarlo en una variable o usarlo en otra cuenta.
  - Cuando se ejecuta un return, la función TERMINA: lo que está abajo
    no se ejecuta.
  - Si una función no tiene return, devuelve undefined.
  - Ojo: console.log solo MUESTRA un valor; return lo DEVUELVE para
    seguir usándolo.

  FUNCIÓN FLECHA (arrow function)
  - Es una forma más corta de escribir funciones:
      const nombre = (parametros) => { instrucciones }
  - Si tiene una sola expresión, se pueden sacar las llaves y el return
    queda implícito.
  - Con un solo parámetro, los paréntesis son opcionales.

  SCOPE (alcance)
  - Global: variables declaradas afuera de todo. Se ven en todos lados.
  - Local: variables declaradas dentro de una función (o de un bloque
    {} con let/const). Solo existen ahí adentro.
  - Desde adentro se puede ver lo de afuera, pero desde afuera NO se
    puede ver lo de adentro.
*/

// Repaso 1: declarar y llamar una función (sin parámetros ni return)
function saludarAlCurso() {
  console.log("¡Hola, comisión! Arrancamos la clase 04 🚀")
}
saludarAlCurso()   // la llamamos una vez...
saludarAlCurso()   // ...y la podemos volver a llamar las veces que queramos

// Repaso 2: parámetros y argumentos
function presentarAlumno(nombre, ciudad) {   // nombre y ciudad son PARÁMETROS
  console.log(nombre + " se suma desde " + ciudad)
}
presentarAlumno("Lucía", "Rosario")      // "Lucía" y "Rosario" son ARGUMENTOS
presentarAlumno("Tomás", "Mendoza")
presentarAlumno("Sofía")                 // Sofía se suma desde undefined 👀

// Repaso 3: return para guardar y reutilizar el resultado
function calcularPrecioFinal(precio, descuento) {
  return precio - precio * descuento
}
const precioConDescuento = calcularPrecioFinal(10000, 0.2)
console.log("Precio final: $" + precioConDescuento)   // Precio final: $8000

// Como devuelve un valor, lo podemos usar en otra cuenta
const totalDosProductos = calcularPrecioFinal(10000, 0.2) + calcularPrecioFinal(5000, 0.1)
console.log("Total de los dos productos: $" + totalDosProductos)   // $12500

// Repaso 4: console.log vs return
function mostrarDoble(numero) {
  console.log(numero * 2)   // solo lo muestra
}
function devolverDoble(numero) {
  return numero * 2         // lo devuelve
}
const resultadoA = mostrarDoble(4)    // imprime 8...
const resultadoB = devolverDoble(4)
console.log(resultadoA)   // undefined → mostrarDoble no tiene return
console.log(resultadoB)   // 8

// Repaso 5: función flecha con return implícito
const esMayorDeEdad = edad => edad >= 18
console.log(esMayorDeEdad(16))   // false
console.log(esMayorDeEdad(25))   // true

// La misma idea, escrita de las 3 formas
function sumarEnvio(precio) {
  return precio + 1500
}
const sumarEnvioFlecha = (precio) => {
  return precio + 1500
}
const sumarEnvioCorta = precio => precio + 1500
console.log(sumarEnvio(3000), sumarEnvioFlecha(3000), sumarEnvioCorta(3000))   // 4500 4500 4500

// Repaso 6: scope global y local
const simboloMoneda = "$"                  // global: se ve en todos lados
function mostrarPrecio(monto) {
  const textoPrecio = simboloMoneda + monto   // local: solo existe acá adentro
  console.log(textoPrecio)
}
mostrarPrecio(1500)                        // $1500
// console.log(textoPrecio)                // ❌ ReferenceError: textoPrecio is not defined

/*
  Y ahora, la pregunta que nos lleva al tema de hoy:
  si quisiéramos guardar los precios de 30 productos... ¿crearíamos 30
  variables? precio1, precio2, precio3... 😵
*/


// ##########################################################
// MÓDULO 01: ARRAYS, LISTA DE ELEMENTOS             📽️ 02
// ##########################################################


// ==========================================================
// 1. ¿QUÉ ES UN ARRAY?                              📽️ 03
// ==========================================================
/*
  Un array es una estructura que nos permite guardar MUCHOS valores en
  UNA sola variable. Es como una caja con compartimentos numerados: cada
  compartimento guarda un dato.

  Sintaxis: corchetes [] y los elementos separados por comas.

    const nombreDelArray = [elemento1, elemento2, elemento3]

  - Puede guardar cualquier tipo de dato: strings, números, booleanos...
  - Se pueden mezclar tipos, pero es mala práctica: lo prolijo es que
    todos los elementos sean del mismo tipo.
  - Un array vacío [] está listo para llenarse después.
*/

// Ejemplo 1: un array de strings
const series = ["Breaking Bad", "Dark", "Stranger Things"]
console.log(series)

// Ejemplo 2: un array de números
const temperaturasSemana = [18, 21, 19, 25, 23, 17, 20]
console.log(temperaturasSemana)

// Ejemplo 3: un array vacío
const carrito = []
console.log(carrito)   // []

// Ejemplo con document.write: mostrar el array en la página
document.write("<h2>1. Mis series favoritas</h2>")
document.write("<p>" + series + "</p>")
// Al concatenar un array con un string, JS lo convierte a texto separado por comas


// ==========================================================
// 2. ÍNDICES Y LA PROPIEDAD .length                 📽️ 04
// ==========================================================
/*
  Dos reglas de oro:

  A) Los índices empiezan en 0.
     El primer elemento está en la posición 0, el segundo en la 1, etc.

       const colores = ["rojo", "verde", "azul"]
       índice:            0        1        2

  B) .length nos dice cuántos elementos tiene el array.
     Es una PROPIEDAD (no lleva paréntesis) y devuelve un number.

  Por eso el último índice SIEMPRE es length - 1.
*/

// Ejemplo 1: los índices de cada elemento
const colores = ["rojo", "verde", "azul"]
console.log(colores[0])   // "rojo"  → índice 0
console.log(colores[1])   // "verde" → índice 1
console.log(colores[2])   // "azul"  → índice 2

// Ejemplo 2: .length
console.log(colores.length)              // 3
console.log(temperaturasSemana.length)   // 7
console.log(carrito.length)              // 0

// Ejemplo 3: el último elemento con length - 1
console.log(series[series.length - 1])   // "Stranger Things"


// ==========================================================
// 3. ÍNDICE VS. CANTIDAD TOTAL                      📽️ 05
// ==========================================================
/*
  Error muy común: confundir el índice con la cantidad de elementos.
  Si un array tiene 3 elementos (length 3), la posición 3 NO existe.

  JavaScript no lanza un error: devuelve undefined. Es un error
  "silencioso", por eso hay que tener cuidado.
*/

const podio = ["Oro", "Plata", "Bronce"]
console.log(podio.length)       // 3
console.log(podio[3])           // undefined ❌ la posición 3 no existe
console.log(podio[podio.length - 1])   // "Bronce" ✅

// 👉 Pregunta para la clase: ¿qué imprime podio[-1]? ¿Y podio[10]?


// ==========================================================
// 4. ACCESO Y MODIFICACIÓN POR ÍNDICE               📽️ 06
// ==========================================================
/*
  Un array es como un estante con cajas numeradas: para usar una caja no
  hay que vaciar todo el estante, solo saber su número.

  - Leer:      array[indice]
  - Modificar: array[indice] = nuevoValor   (pisa el valor anterior)

  Aunque el array sea const, sus elementos SÍ se pueden cambiar: lo que
  no se puede es reasignar la variable entera (colores = [...]).
*/

// Ejemplo 1: leer un valor y usarlo
const dias = ["lunes", "martes", "miércoles", "jueves", "viernes"]
console.log("Hoy es " + dias[2])   // Hoy es miércoles

// Ejemplo 2: modificar un valor
const menuDelDia = ["Milanesa", "Fideos", "Ensalada"]
menuDelDia[1] = "Ravioles"          // se acabaron los fideos
console.log(menuDelDia)             // ["Milanesa", "Ravioles", "Ensalada"]

// Ejemplo 3: usar un valor del array en una cuenta
const precios = [1200, 850, 3000]
const totalPrimeros2 = precios[0] + precios[1]
console.log("Total de los dos primeros: $" + totalPrimeros2)   // $2050


// ##########################################################
// MÓDULO 02: MÉTODOS                                📽️ 08
// ##########################################################
/*
  Un MÉTODO es una función que ya viene incorporada en el array.
  Se usa con un punto: nombreDelArray.metodo()
  (Igual que console.log: "console" es el objeto y "log" el método.)
*/


// ==========================================================
// 5. push Y pop                                     📽️ 09
// ==========================================================
/*
  Trabajan sobre el FINAL del array. Son los más usados.

  push(elemento) → agrega uno o más elementos al final.
  pop()          → quita el último elemento.

  Ambos MODIFICAN el array original.
*/

// Ejemplo 1: push → agregar canciones a una playlist
const playlist = ["Canción A", "Canción B"]
playlist.push("Canción C")
console.log(playlist)          // ["Canción A", "Canción B", "Canción C"]
playlist.push("Canción D", "Canción E")   // se pueden agregar varios
console.log(playlist.length)   // 5

// Ejemplo 2: pop → quitar la última
playlist.pop()
console.log(playlist)          // ["Canción A", "Canción B", "Canción C", "Canción D"]

// Ejemplo 3: pop DEVUELVE el elemento que quitó → lo podemos guardar
const ultimaQuitada = playlist.pop()
console.log("Se quitó: " + ultimaQuitada)   // Se quitó: Canción D


// ==========================================================
// 6. unshift Y shift                            📽️ 10 y 11
// ==========================================================
/*
  Trabajan sobre el INICIO del array.

  unshift(elemento) → agrega al principio. Los demás se corren a la
                      derecha (sus índices suben 1).
  shift()           → quita el primero. Los demás se corren a la
                      izquierda (sus índices bajan 1).

  Cuadro para recordar (filmina 11):
    push    → agregar → final
    unshift → agregar → inicio
    pop     → quitar  → final
    shift   → quitar  → inicio
*/

// Ejemplo 1: unshift → un turno urgente pasa primero
const turnosMedico = ["Pérez", "Gómez", "López"]
turnosMedico.unshift("Urgencia")
console.log(turnosMedico)      // ["Urgencia", "Pérez", "Gómez", "López"]

// Ejemplo 2: shift → atender al primero de la fila
const atendido = turnosMedico.shift()
console.log("Atendiendo a: " + atendido)   // Atendiendo a: Urgencia
console.log(turnosMedico)      // ["Pérez", "Gómez", "López"]

// Ejemplo 3: los 4 métodos juntos
const fila = ["Ana"]
fila.push("Beto")       // ["Ana", "Beto"]
fila.unshift("Caro")    // ["Caro", "Ana", "Beto"]
fila.pop()              // ["Caro", "Ana"]
fila.shift()            // ["Ana"]
console.log(fila)       // 👉 antes de ejecutar: ¿qué queda en la fila?


// ==========================================================
// 7. includes E indexOf                             📽️ 12
// ==========================================================
/*
  Sirven para BUSCAR. Antes de usar un dato, conviene saber si existe.

  includes(elemento) → devuelve true si está, false si no está.
  indexOf(elemento)  → devuelve la posición (índice) donde está,
                       o -1 si no está.

  Ojo: distinguen mayúsculas y minúsculas ("Café" !== "café").
*/

// Ejemplo 1: includes → ¿está invitado?
const invitados = ["Lucía", "Martín", "Sofía", "Tomás"]
console.log(invitados.includes("Sofía"))   // true
console.log(invitados.includes("Pedro"))   // false

// Ejemplo 2: indexOf → ¿en qué lugar está?
console.log(invitados.indexOf("Martín"))   // 1
console.log(invitados.indexOf("Pedro"))    // -1

// Ejemplo 3: includes dentro de un if
const nombreEnLaPuerta = "Tomás"
if (invitados.includes(nombreEnLaPuerta)) {
  console.log("¡Bienvenido, " + nombreEnLaPuerta + "! 🎉")
} else {
  console.log("Lo siento, no estás en la lista")
}


// ==========================================================
// 8. sort, reverse Y join                           📽️ 13
// ==========================================================
/*
  sort()           → ordena los elementos alfabéticamente.
  reverse()        → invierte el orden.
  join(separador)  → une todos los elementos en UN string, con el
                     separador que le pasemos.

  sort y reverse MODIFICAN el array original.
  join NO lo modifica: devuelve un string nuevo.

  ⚠️ sort ordena como si todo fuera texto: con números puede dar
  resultados raros (ver Ejemplo 4).
*/

// Ejemplo 1: sort
const paises = ["Uruguay", "Argentina", "Perú", "Chile"]
paises.sort()
console.log(paises)    // ["Argentina", "Chile", "Perú", "Uruguay"]

// Ejemplo 2: reverse
const pasos = ["Paso 1", "Paso 2", "Paso 3"]
pasos.reverse()
console.log(pasos)     // ["Paso 3", "Paso 2", "Paso 1"]

// Ejemplo 3: join con distintos separadores
console.log(paises.join(", "))     // Argentina, Chile, Perú, Uruguay
console.log(paises.join(" 🌎 "))   // Argentina 🌎 Chile 🌎 Perú 🌎 Uruguay

// Ejemplo 4: la trampa de sort con números
const edades = [9, 100, 25]
edades.sort()
console.log(edades)    // [100, 25, 9] 😮 → compara "1", "2" y "9" como texto

// Ejemplo con document.write: join para mostrar una lista prolija
document.write("<h2>8. Países ordenados</h2>")
document.write("<p>" + paises.join(" - ") + "</p>")


// ==========================================================
// 9. splice                                     📽️ 14 y 15
// ==========================================================
/*
  Agrega, elimina o reemplaza elementos en CUALQUIER posición.
  Modifica el array original.

    array.splice(inicio, cantidad, elemento1, elemento2, ...)

  - inicio:   índice donde empieza el cambio.
  - cantidad: cuántos elementos eliminar desde ahí (0 = ninguno).
  - elementos (opcionales): los que se agregan en ese lugar.

  Los 3 usos:
    Eliminar   → splice(inicio, cantidad)
    Agregar    → splice(inicio, 0, nuevo)
    Reemplazar → splice(inicio, 1, nuevo)
*/

// Ejemplo 1: eliminar → sacar "Matemática" (índice 1)
const materias = ["Lengua", "Matemática", "Historia", "Música"]
materias.splice(1, 1)
console.log(materias)   // ["Lengua", "Historia", "Música"]

// Ejemplo 2: agregar → meter "Inglés" en el índice 2 sin borrar nada
materias.splice(2, 0, "Inglés")
console.log(materias)   // ["Lengua", "Historia", "Inglés", "Música"]

// Ejemplo 3: reemplazar → cambiar "Música" (índice 3) por "Arte"
materias.splice(3, 1, "Arte")
console.log(materias)   // ["Lengua", "Historia", "Inglés", "Arte"]

// Ejemplo 4: combinado con indexOf, cuando no sabemos el índice
const indiceHistoria = materias.indexOf("Historia")
materias.splice(indiceHistoria, 1, "Geografía")
console.log(materias)   // ["Lengua", "Geografía", "Inglés", "Arte"]


// ##########################################################
// MÓDULO 03: RECORRER ARRAYS                        📽️ 18
// ##########################################################
/*
  ITERAR = recorrer: visitar cada elemento, uno por uno, del primero al
  último, para hacer algo con él (mostrarlo, sumarlo, compararlo...).
  Para eso usamos los bucles de la Clase 02.
*/


// ==========================================================
// 10. EL for CLÁSICO                                📽️ 19
// ==========================================================
/*
  Usamos el índice (i) como un dedo que señala cada posición:

    for (let i = 0; i < array.length; i++) {
      // array[i] es el elemento de esta vuelta
    }

  - let i = 0         → empezamos en el primer índice.
  - i < array.length  → seguimos mientras i sea un índice válido.
                        (Es < y no <=: el último índice es length - 1.)
  - i++               → pasamos al siguiente.

  ¿Cuándo usarlo? Cuando necesitamos saber la POSICIÓN, o recorrer de
  forma especial (de atrás para adelante, de 2 en 2...).
*/

// Ejemplo 1: mostrar cada elemento con su posición
const ranking = ["Mario", "Luigi", "Peach"]
for (let i = 0; i < ranking.length; i++) {
  console.log("Puesto " + (i + 1) + ": " + ranking[i])
}

// Ejemplo 2: sumar todos los valores
let sumaTemperaturas = 0
for (let i = 0; i < temperaturasSemana.length; i++) {
  sumaTemperaturas += temperaturasSemana[i]
}
console.log("Promedio de la semana: " + sumaTemperaturas / temperaturasSemana.length)

// Ejemplo 3: recorrer de atrás para adelante
for (let i = ranking.length - 1; i >= 0; i--) {
  console.log(ranking[i])   // Peach, Luigi, Mario
}


// ==========================================================
// 11. for...of                                      📽️ 20
// ==========================================================
/*
  La forma más simple y legible de recorrer un array. No hay índices:
  en cada vuelta, la variable toma directamente el valor del elemento.

    for (const elemento of array) {
      // elemento es el valor de esta vuelta
    }

  Es la forma MÁS RECOMENDADA cuando solo necesitamos los valores.
  Tip: nombrar el array en plural y la variable en singular
  (productos → producto, alumnos → alumno).
*/

// Ejemplo 1: recorrer una lista de strings
const ingredientes = ["harina", "huevos", "leche", "azúcar"]
for (const ingrediente of ingredientes) {
  console.log("Agregar " + ingrediente)
}

// Ejemplo 2: for...of + if → contar los días de calor
let diasDeCalor = 0
for (const temperatura of temperaturasSemana) {
  if (temperatura >= 22) {
    diasDeCalor++
  }
}
console.log("Días de calor esta semana: " + diasDeCalor)   // 2

// Ejemplo 3: for...of + document.write → la receta en la página
document.write("<h2>11. Ingredientes para panqueques</h2>")
for (const ingrediente of ingredientes) {
  document.write("<p>✔ " + ingrediente + "</p>")
}


// ==========================================================
// 12. ARRAYS ANIDADOS                               📽️ 21
// ==========================================================
/*
  Un array puede guardar otros arrays: eso es un array anidado (o matriz,
  si todas las filas tienen el mismo largo). Sirve para datos en forma
  de TABLA, con filas y columnas.

  Para leer un valor usamos DOS índices:
    matriz[fila][posición]
  Se lee de izquierda a derecha: "de la matriz, la fila X; de esa fila,
  la posición Y". Los dos empiezan en 0.
*/

// Ejemplo 1: puntos de 3 jugadores en 3 partidas
const puntos = [
  [50, 80, 65],    // fila 0: Juli
  [90, 70, 85],    // fila 1: Nico
  [40, 95, 60]     // fila 2: Vale
]
console.log(puntos[1])       // [90, 70, 85] → la fila completa de Nico
console.log(puntos[1][0])    // 90 → primera partida de Nico
console.log(puntos[2][1])    // 95 → segunda partida de Vale

// Ejemplo 2: modificar un valor
puntos[0][2] = 100           // Juli mejoró su tercera partida
console.log(puntos[0])       // [50, 80, 100]

// Ejemplo 3: una grilla de cine (L = libre, X = ocupado)
const sala = [
  ["L", "X", "L"],
  ["X", "X", "L"],
  ["L", "L", "L"]
]
console.log("Butaca fila 2, asiento 3: " + sala[1][2])   // L


// ==========================================================
// 13. RECORRER ARRAYS ANIDADOS                      📽️ 22
// ==========================================================
/*
  Un bucle DENTRO de otro:
  - El de AFUERA recorre las filas.
  - El de ADENTRO recorre los valores de cada fila.

  Con for clásico (cuando necesitamos los índices), el límite del bucle
  de adentro es matriz[i].length (el largo de ESA fila).
  Con for...of (cuando solo necesitamos los valores) es más simple.
*/

// Ejemplo 1: for clásico → mostrar cada butaca con su ubicación
for (let i = 0; i < sala.length; i++) {
  for (let j = 0; j < sala[i].length; j++) {
    console.log("Fila " + (i + 1) + ", asiento " + (j + 1) + ": " + sala[i][j])
  }
}

// Ejemplo 2: for...of → contar las butacas libres
let butacasLibres = 0
for (const filaSala of sala) {
  for (const butaca of filaSala) {
    if (butaca === "L") {
      butacasLibres++
    }
  }
}
console.log("Butacas libres: " + butacasLibres)   // 6

// Ejemplo 3: for...of → total de puntos de cada jugador
for (const puntosJugador of puntos) {
  let totalJugador = 0
  for (const punto of puntosJugador) {
    totalJugador += punto
  }
  console.log("Total: " + totalJugador)
}

// Ejemplo con document.write: dibujar la sala en la página
document.write("<h2>13. Sala de cine</h2>")
for (const filaSala of sala) {
  document.write("<p>" + filaSala.join(" ") + "</p>")
}


// ==========================================================
// 14. ERRORES COMUNES CON ARRAYS ANIDADOS           📽️ 23
// ==========================================================
/*
  1) Invertir los índices: puntos[2][0] (fila 2, posición 0) NO es lo
     mismo que puntos[0][2] (fila 0, posición 2).
  2) Usar el largo equivocado en el bucle de adentro: es matriz[i].length,
     no matriz.length.
  3) Pedir una fila que no existe: matriz[5] es undefined, y pedirle una
     posición (matriz[5][0]) CORTA el programa con un error.
*/

console.log(puntos[2][0])    // 40  → fila 2 (Vale), partida 1
console.log(puntos[0][2])    // 100 → fila 0 (Juli), partida 3
console.log(puntos[5])       // undefined
// console.log(puntos[5][0]) // ❌ TypeError: Cannot read properties of undefined


// ==========================================================
// 15. PRÁCTICA EN VIVO                              📽️ 24
// ==========================================================
/*
  Un gimnasio registró cuántas personas fueron a 3 clases durante
  5 días. Cada fila es una clase y cada posición, un día.

  👉 Consignas:
    1) Mostrar cuántas personas fueron a Yoga el día 4.
    2) Con un bucle anidado, calcular el total de cada clase.
    3) Desafío: ¿qué clase tuvo más gente en total?

  Resultado esperado: 1) 14   2) 61, 103 y 45   3) Funcional
*/

const asistencia = [
  [12, 10, 15, 14, 10],    // Yoga
  [20, 18, 22, 25, 18],    // Funcional
  [8, 9, 10, 7, 11]        // Pilates
]
const nombresClases = ["Yoga", "Funcional", "Pilates"]

// Una solución posible (¡intentalo antes de descomentar!):
// console.log(asistencia[0][3])   // 14
//
// let mayorTotal = 0
// let claseGanadora = ""
// for (let i = 0; i < asistencia.length; i++) {
//   let totalClase = 0
//   for (const personas of asistencia[i]) {
//     totalClase += personas
//   }
//   console.log(nombresClases[i] + ": " + totalClase)
//   if (totalClase > mayorTotal) {
//     mayorTotal = totalClase
//     claseGanadora = nombresClases[i]
//   }
// }
// console.log("La clase con más gente fue " + claseGanadora)


// ==========================================================
// 16. TODO JUNTO: MINI SIMULADOR (PRE-ENTREGA 4)    📽️ 25
// ==========================================================
/*
  Un solo array que nace, cambia, se consulta, se corrige y se lista.
  Es la misma secuencia que pide la Pre-Entrega 4, aplicada a una
  veterinaria con su lista de pacientes del día.
*/

// 1) La colección, con un nombre que dice qué guarda
const pacientes = ["Firulais", "Michi", "Rocky", "Luna", "Toby"]

// 2) Manipulación de extremos
pacientes.push("Coco")                 // llega uno más al final
pacientes.unshift("Max")               // urgencia: pasa primero
const seFue = pacientes.pop()          // el último se fue y lo guardamos
console.log("Se retiró sin turno: " + seFue)

// 3) Búsqueda y validación (con prompt)
const buscado = prompt("¿Qué paciente querés buscar? (ej: Rocky)")
if (pacientes.includes(buscado)) {
  console.log("✅ " + buscado + " está en la lista, en la posición " + pacientes.indexOf(buscado))
} else {
  console.log("❌ " + buscado + " no tiene turno hoy")
}

// 4) Corrección por índice con splice
pacientes.splice(2, 1, "Michifuz")     // el nombre estaba mal anotado

// 5) Reporte con una función y for...of (en consola y en la página)
function listarPacientes(lista) {
  console.log("--- Pacientes del día ---")
  document.write("<h2>16. Pacientes del día 🐾</h2>")
  for (const paciente of lista) {
    console.log("Paciente: " + paciente)
    document.write("<p>Paciente: " + paciente + "</p>")
  }
  console.log("Total: " + lista.length + " pacientes")
  document.write("<p><strong>Total: " + lista.length + " pacientes</strong></p>")
}

listarPacientes(pacientes)
