// ==========================================================
// CLASE 02 - CONDICIONALES Y BUCLES
// ==========================================================
// El script sigue el mismo orden que las filminas (Filminas02.html).
// Cada sección indica con 📽️ qué filmina acompaña.
//
//   0. Repaso Clase 01
//
//   MÓDULO 01: CONDICIONALES
//   1. Programas que toman decisiones          📽️ 03
//   2. El condicional if                       📽️ 04
//   3. El camino alternativo: else             📽️ 05
//   4. Decisiones múltiples: else if           📽️ 06
//   5. switch                                  📽️ 07 y 08
//   6. Errores comunes con condicionales       📽️ 09
//
//   MÓDULO 02: COMPARACIONES Y CONDICIONES COMPUESTAS
//   7.  Operadores de comparación              📽️ 12
//   8.  Operadores lógicos: &&, || y !         📽️ 13
//   9.  Cortocircuito y textos                 📽️ 14
//   10. En vivo: Mundial 2022                  📽️ 15
//
//   MÓDULO 03: BUCLES
//   11. El bucle for                           📽️ 19
//   12. El bucle while                         📽️ 20
//   13. Bucles infinitos                       📽️ 21
//   14. El bucle do...while                    📽️ 22
//   15. ¿Qué bucle elijo?                      📽️ 23
//   16. Bucles + condicionales (Pre-Entrega 2) 📽️ 24
// ==========================================================


// ==========================================================
// 0. REPASO CLASE 01
// ==========================================================
/*
  Antes de arrancar, repasamos lo que vamos a usar todo el tiempo hoy:

  - Variables:
      const → el valor NO cambia (opción por defecto).
      let   → el valor VA a cambiar (contadores, totales, saldos).
  - Tipos de datos: number, string, boolean, undefined y null.
    typeof nos dice de qué tipo es un valor.
  - Concatenación: el + con al menos un string PEGA los valores.
  - prompt() SIEMPRE devuelve un string. Para hacer cuentas lo pasamos a
    número con parseInt() (enteros) o parseFloat() (decimales).
  - Operadores aritméticos: + - * / % **
    El % (resto) nos va a servir hoy para saber si un número es par.
*/

// Repaso 1: variables, tipos y typeof
const nombreTienda = "Kiosco JS"
let cantidadCaramelos = 30
cantidadCaramelos = cantidadCaramelos - 5     // let se puede reasignar
console.log(nombreTienda, "tiene", cantidadCaramelos, "caramelos")
console.log(typeof nombreTienda)        // "string"
console.log(typeof cantidadCaramelos)   // "number"

// Repaso 2: concatenación y operadores aritméticos
const precioAlfajor = 800
const cantidadAlfajores = 3
console.log("Total: $" + precioAlfajor * cantidadAlfajores)   // Total: $2400
console.log("10 % 3 =", 10 % 3)     // 1 → el resto de dividir 10 por 3
console.log("8 % 2 =", 8 % 2)       // 0 → resto 0: 8 es par

// Repaso 3: prompt() y parseInt()
const textoIngresado = prompt("¿Cuántos años tenés?")
console.log(typeof textoIngresado)          // "string" (aunque escribas un número)
const edadUsuario = parseInt(textoIngresado)
console.log(typeof edadUsuario)             // "number"
console.log("El año que viene vas a tener " + (edadUsuario + 1) + " años")
// Ojo: sin el parseInt, "30" + 1 daría "301" (concatena en vez de sumar)


// ##########################################################
// MÓDULO 01: CONDICIONALES                       📽️ 02
// ##########################################################


// ==========================================================
// 1. PROGRAMAS QUE TOMAN DECISIONES               📽️ 03
// ==========================================================
/*
  Hasta ahora el código se ejecutaba de arriba hacia abajo, línea por
  línea, y hacía SIEMPRE lo mismo.

  Pero muchas veces el programa tiene que elegir qué hacer según la
  situación. Para eso hace una PREGUNTA (la condición) y, según la
  respuesta, sigue un camino u otro:

    ¿Sos mayor de 18?             Sí → entrás al sitio    No → acceso bloqueado
    ¿Tenés la llave?              Sí → se abre la puerta  No → "Cerrado"
    ¿Alcanza el saldo?            Sí → entrega el dinero  No → rechaza

  Una condición es cualquier expresión que da true o false.
  Estas decisiones se escriben con condicionales: if, else, else if y switch.
*/


// ==========================================================
// 2. EL CONDICIONAL if                             📽️ 04
// ==========================================================
/*
  if significa "si". Si la condición es verdadera, ejecuta el bloque.

    if (condicion) {
      // solo se ejecuta si la condición es true
    }

  - JavaScript evalúa lo que está entre los paréntesis.
  - Si da true  → ejecuta lo que está entre las llaves { }.
  - Si da false → saltea el bloque y sigue con el resto del código.

  (El === pregunta "¿es igual a?". Lo vemos en detalle en el Módulo 02.)
*/

// Ejemplo 1: el casino online de la filmina 03
const edadJugador = 20
if (edadJugador >= 18) {
  console.log("Bienvenido al casino 🎰")
}
// 👉 Cambiá edadJugador a 15: ¿qué se imprime? (nada: el if se saltea)

// Ejemplo 2: una condición con un booleano
const estaLloviendo = true
if (estaLloviendo) {
  console.log("Llevá paraguas ☂️")
}
// estaLloviendo ya ES true o false: no hace falta escribir
// if (estaLloviendo === true)

// Ejemplo 3: según el rol del usuario (como el panel de la filmina 04)
const rolUsuario = "profesor"
if (rolUsuario === "profesor") {
  console.log("Podés cargar las notas del curso")
}
// 👉 Cambiá rolUsuario a "alumno" y volvé a ejecutar


// ==========================================================
// 3. EL CAMINO ALTERNATIVO: else                   📽️ 05
// ==========================================================
/*
  else significa "de lo contrario". Se ejecuta cuando la condición del if
  es false.

    if (condicion) {
      // si es true
    } else {
      // si es false
    }

  - Siempre se ejecuta UNO de los dos bloques, nunca los dos.
  - El else no lleva condición: es "en cualquier otro caso".
  - Es opcional, pero sirve para darle una respuesta al usuario también
    cuando algo sale mal (si no, pensaría que el programa no hace nada).
*/

// Ejemplo 1: cajero automático
const saldoCuenta = 5000
const montoARetirar = 8000
if (montoARetirar <= saldoCuenta) {
  console.log("Retiro aprobado. Retire su dinero.")
} else {
  console.log("Saldo insuficiente. Operación rechazada.")
}

// Ejemplo 2: par o impar (usando el % del repaso)
const numeroElegido = 7
if (numeroElegido % 2 === 0) {
  console.log(numeroElegido + " es par")
} else {
  console.log(numeroElegido + " es impar")
}

// Ejemplo 3: con prompt (descomentá para probar)
// const respuesta = prompt("¿Cuánto es 3 x 4?")
// if (parseInt(respuesta) === 12) {
//   console.log("¡Correcto!")
// } else {
//   console.log("Incorrecto, la respuesta era 12")
// }


// ==========================================================
// 4. DECISIONES MÚLTIPLES: else if                 📽️ 06
// ==========================================================
/*
  ¿Y si hay más de dos caminos? Para eso encadenamos else if.

    if (condicion1) {
      ...
    } else if (condicion2) {
      ...
    } else {
      ...
    }

  Reglas de oro:
  - Orden: se revisa de arriba hacia abajo.
  - Exclusividad: en cuanto una condición da true, se ejecuta ese bloque y
    TODOS los demás se ignoran. Solo se ejecuta UN bloque.
  - El else final es la "red de seguridad": atrapa todo lo que no entró
    en las condiciones anteriores.
  - Por eso el orden importa: ir de lo más específico a lo más general.
*/

// Ejemplo 1: estado de la batería del celular
const bateria = 15
if (bateria > 80) {
  console.log("Batería llena 🔋")
} else if (bateria > 20) {
  console.log("Batería media")
} else {
  console.log("Batería baja, conectá el cargador 🪫")
}

// Ejemplo 2: precio de la entrada del cine según la edad
const edadCliente = 70
if (edadCliente < 12) {
  console.log("Entrada infantil: $3000")
} else if (edadCliente >= 65) {
  console.log("Entrada jubilado: $3500")
} else {
  console.log("Entrada general: $6000")
}

// Ejemplo 3: saludo según la hora del día
const hora = 21
if (hora < 12) {
  console.log("¡Buen día!")
} else if (hora < 20) {
  console.log("¡Buenas tardes!")
} else {
  console.log("¡Buenas noches!")
}


// ==========================================================
// 5. switch                                     📽️ 07 y 08
// ==========================================================
/*
  Compara UNA variable contra varios valores EXACTOS. Es más prolijo que
  muchos else if seguidos preguntando por la misma variable.

  Pensalo como una máquina expendedora: apretás un botón (el valor) y la
  máquina busca qué producto corresponde a ese botón. Si el botón no
  existe, te devuelve la moneda (el default).

    switch (variable) {
      case valor1:
        // si variable === valor1
        break
      case valor2:
        // si variable === valor2
        break
      default:
        // si no coincidió ningún case
    }

  Cómo funciona, paso a paso:
  1) Se mira el valor que está entre los paréntesis del switch.
  2) Se lo compara con cada case, de ARRIBA hacia ABAJO.
  3) En el primer case que coincide, se ejecuta el código que tiene debajo.
  4) Al llegar al break, se sale del switch y el programa sigue después
     de la llave de cierre }.
  5) Si ningún case coincidió, se ejecuta el default.

  Componentes (filmina 08):
  - case: cada valor posible. Lleva dos puntos (:) al final, no llaves.
    La comparación es estricta (===): el valor y el tipo tienen que ser
    iguales. Por eso "7" no coincide con 7, ni "Verde" con "verde".
  - break: "ya encontré lo que buscaba, salgo del switch". Si lo olvidamos,
    sigue ejecutando los case de abajo aunque no coincidan. A eso se lo
    llama "fall-through" (caída): el código "se cae" al case siguiente.
  - default: es el "else" del switch. Es opcional, pero es buena práctica
    ponerlo. Va al final y no necesita break.
  - Si dos case comparten resultado, se escriben uno debajo del otro sin
    nada en el medio (lo vemos en el Ejemplo 2).

  El mismo semáforo del Ejemplo 1, escrito con if / else if:
    if (colorSemaforo === "verde") { ... }
    else if (colorSemaforo === "amarillo") { ... }
    else if (colorSemaforo === "rojo") { ... }
    else { ... }
  Funciona igual, pero con switch no repetimos "colorSemaforo ===" en
  cada línea y se lee más fácil.

  ¿if o switch?
    switch → una sola variable contra valores fijos (días, opciones de menú,
             colores, estados de un pedido).
    if     → rangos (mayor que, menor que) o condiciones compuestas.
             Con switch NO se puede preguntar "¿es mayor a 18?".
*/

// Ejemplo 1: semáforo
const colorSemaforo = "amarillo"
switch (colorSemaforo) {
  case "verde":
    console.log("Avanzá")
    break
  case "amarillo":
    console.log("Precaución, frená")
    break
  case "rojo":
    console.log("Detenete")
    break
  default:
    console.log("Semáforo fuera de servicio")
}

// 👉 Cambiá colorSemaforo por "rojo", "azul" y "Verde" (con mayúscula).
//    ¿Qué se imprime en cada caso?

// Ejemplo 2: varios case con el mismo resultado
// Si mes es 6, no hay código en "case 6:", así que "cae" al case 7 y al 8
// hasta encontrar el console.log y el break. Así agrupamos valores.
const mes = 7
switch (mes) {
  case 12:
  case 1:
  case 2:
    console.log("Verano ☀️")
    break
  case 6:
  case 7:
  case 8:
    console.log("Invierno ❄️")
    break
  default:
    console.log("Otoño o primavera")
}

// Ejemplo 3: menú con prompt
const opcionMenu = prompt("Elegí una opción:\n1 - Ver saldo\n2 - Depositar\n3 - Salir")
switch (opcionMenu) {
  case "1":
    console.log("Tu saldo es $5000")
    break
  case "2":
    console.log("Ingresando al menú de depósitos...")
    break
  case "3":
    console.log("¡Hasta luego!")
    break
  default:
    console.log("Opción inválida")
}
// Los case van entre comillas porque prompt() devuelve un string:
// "1" === 1 da false.


// ==========================================================
// 6. ERRORES COMUNES CON CONDICIONALES             📽️ 09
// ==========================================================
/*
  1) Confundir = con === :
       if (edad = 18)   ❌ ASIGNA 18 a edad (no pregunta nada)
       if (edad === 18) ✅ PREGUNTA si edad es igual a 18

  2) Olvidar el break en un switch → se ejecutan también los case de abajo.

  3) Poner primero la condición más general en un else if → las de abajo
     nunca se ejecutan.

  4) Comparar un número con lo que devuelve prompt() sin convertirlo.
*/

// Error 3 en acción: con 95 puntos debería decir "¡Récord!", pero...
const puntaje = 95
if (puntaje > 50) {
  console.log("Buen puntaje")
} else if (puntaje > 90) {
  console.log("¡Récord!")   // NUNCA se ejecuta: 95 ya entró en > 50
}
// 👉 Solución: preguntar primero por > 90 y después por > 50.

// Error 2 en acción: falta el break en "café"
const bebida = "café"
switch (bebida) {
  case "café":
    console.log("Preparando café")
  case "té":
    console.log("Preparando té")   // ⚠️ también se imprime
    break
  default:
    console.log("No tenemos esa bebida")
}


// ##########################################################
// MÓDULO 02: COMPARACIONES Y CONDICIONES COMPUESTAS  📽️ 11
// ##########################################################


// ==========================================================
// 7. OPERADORES DE COMPARACIÓN                     📽️ 12
// ==========================================================
/*
  Comparan dos valores y SIEMPRE devuelven un booleano (true o false).
  Son las "preguntas" que ponemos dentro del if.

    ===  igualdad estricta     ¿mismo valor Y mismo tipo?
    !==  desigualdad estricta  ¿distinto valor O distinto tipo?
    >    mayor que
    <    menor que
    >=   mayor o igual (incluye el límite)
    <=   menor o igual (incluye el límite)

  == vs ===:
    ==  compara solo el valor y convierte los tipos por su cuenta:
        5 == "5" → true
    === compara valor Y tipo:
        5 === "5" → false
    Usamos SIEMPRE === y !== para evitar sorpresas.
*/

// Ejemplo 1: === vs ==
console.log(10 === 10)      // true
console.log(10 === "10")    // false → uno es number y el otro string
console.log(10 == "10")     // true  → == convierte el tipo (por eso lo evitamos)

// Ejemplo 2: el límite con > y >=
const notaParcial = 4
console.log(notaParcial > 4)    // false → 4 no es MAYOR que 4
console.log(notaParcial >= 4)   // true  → >= incluye el 4

// Ejemplo 3: !== para detectar un cambio
const claveGuardada = "gato2024"
const claveNueva = "perro2025"
if (claveNueva !== claveGuardada) {
  console.log("La clave fue cambiada")
}


// ==========================================================
// 8. OPERADORES LÓGICOS: &&, || Y !                📽️ 13
// ==========================================================
/*
  Sirven para COMBINAR varias condiciones (condiciones compuestas).

  && (AND, "y")  → true solo si TODAS las condiciones son true.
  || (OR, "o")   → true si AL MENOS UNA condición es true.
  !  (NOT, "no") → invierte el valor: !true es false y !false es true.

  Tabla rápida:
    true  && true  → true      true  || true  → true
    true  && false → false     true  || false → true
    false && false → false     false || false → false
*/

// Ejemplo 1: AND (&&) → entrar al bar
// Para entrar tienen que cumplirse LAS DOS condiciones:
// tener dinero Y ser mayor de 18. Si falla alguna, no entrás.
const tengoDinero = true
const edadEnLaPuerta = 20
if (tengoDinero && edadEnLaPuerta >= 18) {
  console.log("¡Adelante, podés entrar al bar! 🍻")
} else {
  console.log("No podés entrar al bar")
}
// 👉 Probá estas combinaciones y fijate qué pasa:
//    tengoDinero = true,  edad = 20 → entra    (true  && true)
//    tengoDinero = false, edad = 20 → no entra (false && true)
//    tengoDinero = true,  edad = 16 → no entra (true  && false)
//    tengoDinero = false, edad = 16 → no entra (false && false)

// Ejemplo 2: OR (||) → descuento de fin de semana
const diaCompra = "sábado"
if (diaCompra === "sábado" || diaCompra === "domingo") {
  console.log("Hoy hay 10% de descuento")
} else {
  console.log("Precio normal")
}

// Ejemplo 3: NOT (!) → modo no molestar
const modoNoMolestar = false
if (!modoNoMolestar) {
  console.log("🔔 Tenés una notificación nueva")
}

// Ejemplo 4: combinando los tres → entrar a un recital
const tieneEntrada = true
const edadAsistente = 16
const vieneConAdulto = true
const estaEnListaNegra = false
if (tieneEntrada && (edadAsistente >= 18 || vieneConAdulto) && !estaEnListaNegra) {
  console.log("Puede entrar al recital 🎸")
} else {
  console.log("No puede entrar")
}
// Los paréntesis agrupan, igual que en matemática: primero se resuelve el ||


// ==========================================================
// 9. CORTOCIRCUITO Y COMPARACIÓN DE TEXTOS         📽️ 14
// ==========================================================
/*
  Cortocircuito: JavaScript deja de evaluar apenas sabe el resultado.
  - Con &&, si la primera condición es false, ya no mira las demás
    (el resultado ya es false).
  - Con ||, si la primera es true, ya no mira las demás
    (el resultado ya es true).

  Textos: las comparaciones distinguen mayúsculas y minúsculas.
  "Hola" y "hola" son textos DISTINTOS para JavaScript.
*/

// Ejemplo 1: cortocircuito con &&
const hayStock = false
const pagoAprobado = true
if (hayStock && pagoAprobado) {
  console.log("Compra confirmada")
} else {
  console.log("No se pudo completar la compra")
}
// Como hayStock es false, JavaScript ni siquiera revisa pagoAprobado.

// Ejemplo 2: cortocircuito con ||
const esAdmin = true
const esModerador = false
if (esAdmin || esModerador) {
  console.log("Podés borrar comentarios")
}
// Como esAdmin es true, ya no revisa esModerador.

// Ejemplo 3: mayúsculas y minúsculas
const ciudad = "Córdoba"
console.log(ciudad === "córdoba")   // false
console.log(ciudad === "Córdoba")   // true


// ==========================================================
// 10. EN VIVO: MUNDIAL 2022                        📽️ 15
// ==========================================================
/*
  Ejercicio para hacer en clase: combinamos comparaciones y operadores
  lógicos con datos de la Selección.
  👉 Antes de ejecutar: ¿qué creen que se va a imprimir?
  👉 Después: cambien los valores y vuelvan a probar.
*/

const golesJulian = 4
const atajadasDibuEnPenales = 1   // en la final le atajó el penal a Coman
const esLaFinal = true

if (golesJulian >= 4) {
  console.log("Julián terminó entre los goleadores del Mundial")
} else {
  console.log("Julián no llegó a 4 goles")
}

if (esLaFinal && atajadasDibuEnPenales > 0) {
  console.log("¡El Dibu atajó en la final! 🧤")
}

if (!esLaFinal || golesJulian === 0) {
  console.log("Este mensaje no debería aparecer... ¿por qué?")
}


// ##########################################################
// MÓDULO 03: BUCLES                                📽️ 18
// ##########################################################
/*
  ¿Escribirías 100 veces console.log para mostrar los números del 1 al
  100? Para eso existen los bucles (o ciclos, o loops).

  Un bucle REPITE un bloque de código mientras se cumpla una condición.
  Cada repetición se llama ITERACIÓN (o "vuelta").

  Dos atajos que vamos a usar mucho:
    i++          es lo mismo que  i = i + 1
    i--          es lo mismo que  i = i - 1
    total += 5   es lo mismo que  total = total + 5
*/


// ==========================================================
// 11. EL BUCLE for                                 📽️ 19
// ==========================================================
/*
  Se usa cuando SABEMOS cuántas veces queremos repetir algo.

    for (inicialización; condición; incremento) {
      // código que se repite
    }

  1) Inicialización (let i = 1): se ejecuta UNA vez, al principio.
  2) Condición (i <= 5): se revisa ANTES de cada vuelta. Si es false,
     el bucle termina.
  3) Incremento (i++): se ejecuta al FINAL de cada vuelta.

  Recorrido de for (let i = 1; i <= 3; i++):
    i = 1 → ¿1 <= 3? sí → ejecuta → i pasa a 2
    i = 2 → ¿2 <= 3? sí → ejecuta → i pasa a 3
    i = 3 → ¿3 <= 3? sí → ejecuta → i pasa a 4
    i = 4 → ¿4 <= 3? no → TERMINA
*/

// Ejemplo 1: contar del 1 al 5
for (let i = 1; i <= 5; i++) {
  console.log("Número: " + i)
}

// Ejemplo 2: tabla del 3
console.log("Tabla del 3:")
for (let i = 1; i <= 10; i++) {
  console.log("3 x " + i + " = " + 3 * i)
}

// Ejemplo 3: acumular → sumar del 1 al 100
let sumaTotal = 0
for (let i = 1; i <= 100; i++) {
  sumaTotal += i
}
console.log("La suma del 1 al 100 es " + sumaTotal)   // 5050

// Ejemplo extra: contar hacia atrás de 2 en 2
for (let i = 10; i >= 0; i -= 2) {
  console.log(i)   // 10, 8, 6, 4, 2, 0
}


// ==========================================================
// 12. EL BUCLE while                               📽️ 20
// ==========================================================
/*
  while significa "mientras". Repite el bloque MIENTRAS la condición sea
  verdadera. Se usa cuando NO sabemos cuántas vueltas va a dar.

    while (condicion) {
      // código que se repite
      // ⚠️ algo acá adentro tiene que hacer que la condición cambie
    }

  - La condición se revisa ANTES de cada vuelta: si es false desde el
    principio, el bloque no se ejecuta nunca.
  - La variable de control se crea ANTES del bucle y se actualiza ADENTRO.

  Analogía: "mientras haya nafta en el tanque, el auto sigue andando".
*/

// Ejemplo 1: ahorrar hasta llegar a una meta
let ahorro = 0
let semanas = 0
while (ahorro < 10000) {
  ahorro += 1500
  semanas++
}
console.log("Llegaste a la meta en " + semanas + " semanas ($" + ahorro + ")")

// Ejemplo 2: duplicar hasta pasar 1000
let bacterias = 1
let horas = 0
while (bacterias <= 1000) {
  bacterias = bacterias * 2
  horas++
}
console.log("Después de " + horas + " horas hay " + bacterias + " bacterias")

// Ejemplo 3: repetir hasta que el usuario escriba "salir" (descomentá para probar)
// let mensaje = ""
// while (mensaje !== "salir") {
//   mensaje = prompt("Escribí algo (o 'salir' para terminar)")
//   console.log("Escribiste: " + mensaje)
// }
// console.log("Programa terminado")


// ==========================================================
// 13. BUCLES INFINITOS                             📽️ 21
// ==========================================================
/*
  Si la condición NUNCA se vuelve false, el bucle no termina nunca y el
  navegador se cuelga. Causas típicas:
  - Olvidarse de actualizar la variable de control (i++, contador--, etc.).
  - Actualizarla para el lado equivocado.
  - Escribir == en vez de = al querer cambiar el valor.

  ⚠️ NO descomentes estos ejemplos: se cuelga la pestaña.
*/

// Falta el contador++ → contador siempre vale 0
// let contador = 0
// while (contador < 5) {
//   console.log(contador)
// }

// i sube en vez de bajar → siempre es mayor a 0
// for (let i = 10; i > 0; i++) {
//   console.log(i)
// }

// Si te pasa: cerrá la pestaña, corregí el código y volvé a abrirla.


// ==========================================================
// 14. EL BUCLE do...while                          📽️ 22
// ==========================================================
/*
  Igual que el while, pero la condición se revisa AL FINAL. Por eso el
  bloque se ejecuta SIEMPRE AL MENOS UNA VEZ.

    do {
      // se ejecuta al menos una vez
    } while (condicion)

  Uso típico: pedir un dato con prompt y volver a pedirlo hasta que sea
  válido (la primera vez SIEMPRE hay que pedirlo).
*/

// Ejemplo 1: se ejecuta una vez aunque la condición sea false
let vueltas = 10
do {
  console.log("Entré al do aunque vueltas ya vale " + vueltas)
  vueltas++
} while (vueltas < 5)

// Ejemplo 2: pedir un número del 1 al 10 hasta que sea válido (descomentá para probar)
// let numeroValido
// do {
//   numeroValido = parseInt(prompt("Ingresá un número del 1 al 10"))
// } while (isNaN(numeroValido) || numeroValido < 1 || numeroValido > 10)
// console.log("Elegiste el " + numeroValido)
// isNaN(x) da true si x NO es un número (por ejemplo, si escribieron letras)


// ==========================================================
// 15. ¿QUÉ BUCLE ELIJO?                            📽️ 23
// ==========================================================
/*
  for        → sé CUÁNTAS veces se repite.
               Ej: mostrar los números del 1 al 10.
  while      → NO sé cuántas veces: depende de una condición.
               Puede no ejecutarse nunca.
               Ej: repetir hasta que el usuario escriba "salir".
  do...while → igual que while, pero se ejecuta AL MENOS UNA VEZ.
               Ej: pedir un dato y repetir hasta que sea válido.

  👉 Pregunta para la clase: ¿qué bucle usarían para...
     - mostrar los 12 meses del año?           (for)
     - seguir jugando hasta perder las 3 vidas? (while)
     - pedir una contraseña hasta que sea correcta? (do...while)
*/


// ==========================================================
// 16. BUCLES + CONDICIONALES (PRE-ENTREGA 2)        📽️ 24
// ==========================================================
/*
  La verdadera potencia aparece cuando ponemos un if DENTRO de un bucle:
  el bucle repite y el if decide qué hacer en cada vuelta.
  Es justo lo que pide la Pre-Entrega 2: un bucle con un condicional adentro.
*/

// Ejemplo 1: números pares e impares del 1 al 10
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(i + " es par")
  } else {
    console.log(i + " es impar")
  }
}

// Ejemplo 2: contar cuántos múltiplos de 7 hay entre 1 y 50
let multiplosDeSiete = 0
for (let i = 1; i <= 50; i++) {
  if (i % 7 === 0) {
    multiplosDeSiete++
  }
}
console.log("Hay " + multiplosDeSiete + " múltiplos de 7 entre 1 y 50")   // 7

// Ejemplo 3: PIN del celular con 3 intentos (descomentá para probar)
// const pinCorrecto = "4321"
// let intentos = 0
// let desbloqueado = false
// while (intentos < 3 && !desbloqueado) {
//   const pinIngresado = prompt("Ingresá el PIN")
//   if (pinIngresado === pinCorrecto) {
//     desbloqueado = true
//     console.log("📱 Celular desbloqueado")
//   } else {
//     intentos++
//     console.log("PIN incorrecto. Te quedan " + (3 - intentos) + " intentos")
//   }
// }
// if (!desbloqueado) {
//   console.log("🔒 Celular bloqueado por demasiados intentos")
// }

// Ejemplo 4: menú que se repite hasta elegir "Salir" (while + switch) (descomentá para probar)
// let saldo = 1000
// let opcion = ""
// while (opcion !== "3") {
//   opcion = prompt("1 - Ver saldo\n2 - Depositar $500\n3 - Salir")
//   switch (opcion) {
//     case "1":
//       console.log("Saldo: $" + saldo)
//       break
//     case "2":
//       saldo += 500
//       console.log("Depositaste $500. Nuevo saldo: $" + saldo)
//       break
//     case "3":
//       console.log("¡Gracias por usar el cajero!")
//       break
//     default:
//       console.log("Opción inválida")
//   }
// }
