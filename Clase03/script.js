// ==========================================
// REPASO CLASE 2: if / else if / else y bucle for
// ==========================================

/*
Antes de arrancar con funciones, repasamos rápido dos temas de la clase anterior
con ejemplos cotidianos y sencillos.

if / else if / else:
Permiten ejecutar distintos bloques de código según se cumpla una condición.
JavaScript evalúa las condiciones de arriba hacia abajo y ejecuta el primer
bloque cuya condición sea verdadera; si ninguna se cumple, ejecuta el "else".
*/

// Repaso 1: if / else if / else - Nota de un examen (escala 0 a 10)
// ¿Por qué parseFloat? prompt() SIEMPRE devuelve un string (texto), aunque
// la persona escriba un número: si ingresa 6, recibimos "6" y no 6.
// parseFloat convierte ese texto en un número (y acepta decimales, como 6.5;
// parseInt, en cambio, se quedaría solo con la parte entera).
// Así nos aseguramos de comparar número contra número en los if de abajo,
// en vez de depender de que JavaScript convierta el texto por su cuenta.
const nota = parseFloat(prompt("Ingresá la nota del examen (0 a 10):"));

if (nota < 4) {
  console.log("Desaprobado");
} else if (nota < 7) {
  console.log("Aprobado");
} else {
  console.log("Promocionado");
}

// Repaso 1b: if / else if / else
const edad = 20;

if (edad < 13) {
  console.log("Sos un niño");
} else if (edad < 18) {
  console.log("Sos un adolescente");
} else {
  console.log("Sos un adulto");
}

// Repaso 2: bucle for
// Ejemplo: la tabla del 5. La variable i arranca en 1, se repite mientras
// sea menor o igual a 10, y en cada vuelta aumenta en 1 (i++).
console.log("Tabla del 5:");

for (let i = 1; i <= 10; i++) {
  console.log(`5 x ${i} = ${5 * i}`);
}

// Repaso 3: bucle while
// Se repite mientras la condición sea verdadera; hay que actualizar la
// variable dentro del bucle para que en algún momento se corte.
console.log("Cuenta regresiva:");
let contador = 3;

while (contador > 0) {
  console.log(contador);
  contador--;
}
console.log("¡Despegue!");

// Repaso 4: switch
/*
El switch compara UN valor contra distintos casos posibles. Es una
alternativa más prolija que un if/else if largo cuando comparamos siempre
la misma variable contra valores fijos.

Cómo funciona paso a paso:
1) switch (variable): se evalúa el valor que está entre paréntesis.
2) case valor: JavaScript compara ese valor con cada case, de arriba hacia
   abajo, usando comparación estricta (===). Por eso "5" no es igual a 5,
   y "Sábado" no es igual a "sábado".
3) Cuando encuentra un case que coincide, ejecuta el código que está
   debajo de él.
4) break: corta el switch y sale. Si nos olvidamos el break, JavaScript
   sigue ejecutando el código de los case siguientes aunque no coincidan
   (esto se llama "fall-through" o "caída").
5) default: es como el "else" del if. Se ejecuta si ningún case coincidió.
   Es opcional, pero es buena práctica ponerlo.

Así se vería lo mismo escrito con if/else if:
  if (diaSemana === "sábado" || diaSemana === "domingo") { ... }
  else if (diaSemana === "miércoles") { ... }
  else { ... }
*/
const diaSemana = "miércoles";

switch (diaSemana) {
  // Dos case seguidos sin código ni break en el medio: si es "sábado" no
  // hay nada que ejecutar, así que "cae" al siguiente case y ejecuta lo
  // mismo que "domingo". Así agrupamos varios valores con un mismo resultado.
  case "sábado":
  case "domingo":
    console.log("Es fin de semana");
    break; // Sale del switch: no sigue mirando los demás case

  case "miércoles":
    console.log("Ya pasamos la mitad de la semana");
    break;

  // Si diaSemana no es ninguno de los anteriores (lunes, martes, jueves,
  // viernes o cualquier otro texto), se ejecuta el default.
  default:
    console.log("Es un día de semana");
}
// Probá cambiar diaSemana por "domingo", "lunes" o "Sábado" (con mayúscula)
// y fijate qué se imprime en cada caso.

// ==========================================
// INTRODUCCIÓN A FUNCIONES
// ==========================================

/*
¿Qué es una función?
Una función es un bloque de código reutilizable que agrupa instrucciones para
realizar una tarea específica. En vez de escribir la misma lógica muchas
veces, la escribimos una sola vez dentro de una función y la "llamamos" cada
vez que la necesitamos.

¿Para qué se usan?
- Reutilizar código: escribimos la lógica una vez y la usamos muchas veces.
- Modularizar: dividimos un problema grande en piezas chicas y manejables.
- Abstraer: usamos una función (ej: enviarEmail()) sin necesidad de recordar
  cada línea de código interna cada vez que la llamamos.
*/

// Ejemplo básico: cómo se define y cómo se llama una función
function anunciarRecreo() {
  console.log("¡Es hora del recreo!");
}

// Para que el código de la función se ejecute, hay que "llamarla"
anunciarRecreo();

// Ejemplo básico matemático: la misma idea, con una cuenta simple
function mostrarResta() {
  console.log(10 - 4);
}
mostrarResta();

// ==========================================
// DECLARACIÓN Y EXPRESIÓN DE FUNCIONES
// ==========================================

/*
Imagina que estás construyendo una aplicación de cocina. Tenés un libro de
recetas físico guardado en el estante y, además, tenés notas adhesivas
pegadas en la heladera con instrucciones rápidas. En JavaScript las
funciones funcionan de forma parecida: son bloques de código reutilizables,
pero la forma en que las "guardamos" o "anunciamos" determina cómo y cuándo
podemos usarlas.

1) ¿Por qué necesitamos funciones?
En el módulo anterior usamos ciclos for y condicionales if. Si quisiéramos
repetir esa lógica en distintas partes del código, tendríamos que copiar y
pegar. Las funciones evitan eso porque permiten:
- Reutilizar código: escribimos la lógica una vez y la usamos mil veces.
- Modularizar: dividir un problema grande en piezas pequeñas y manejables.
- Abstraer: usar una función como enviarEmail() sin necesidad de recordar
  cada línea de código interna cada vez que la llamamos.
*/

// 2) Declaración de función (la forma clásica)
// Se usa la palabra reservada "function", un nombre, paréntesis para los
// parámetros y llaves para el cuerpo del código.
function darBienvenida(alumno) {
  console.log("¡Bienvenido/a al curso, " + alumno + "!");
}
darBienvenida("Martina");

/*
Características principales de la declaración de función:
- Nombre obligatorio: al ser una declaración independiente, necesita un
  nombre para poder ser referenciada.
- Hoisting (elevación): JavaScript "mueve" virtualmente estas declaraciones
  al principio del código antes de ejecutarlo, por eso se pueden llamar
  antes de la línea donde están escritas.
- Claridad: son fáciles de identificar como "herramientas" disponibles en
  todo el archivo.
*/

// 3) Expresión de función (funciones como valores)
// En JavaScript las funciones son "ciudadanos de primera clase": se pueden
// asignar a una variable como cualquier otro valor.
const desearSuerte = function (alumno) {
  console.log("¡Suerte en el examen, " + alumno + "!");
};
desearSuerte("Martina");

/*
Características principales de la expresión de función:
- Pueden ser anónimas: la función después del "=" no tiene nombre propio,
  se la conoce por el nombre de la variable (desearSuerte).
- No tienen hoisting de la misma manera: no se puede llamar a esta función
  antes de la línea donde fue definida.
*/

// 4) El concepto de Hoisting: el "truco de magia" de JavaScript

// Función declarada: se puede llamar ANTES de que aparezca escrita en el archivo
avisarHorario();
function avisarHorario() {
  console.log("La clase empieza a las 19 hs.");
}
// Esto funciona por el hoisting, pero no es recomendado: llamar a una
// función antes de declararla arruina el orden de lectura del código.

// Función expresada: NO se puede llamar antes de ser definida
// prepararMate(); // ❌ Error: "Cannot access 'prepararMate' before initialization"
const prepararMate = function () {
  console.log("Preparando el mate...");
};
prepararMate();

// ==========================================
// PARÁMETROS, ARGUMENTOS Y RETORNO DE VALORES
// ==========================================

/*
Para que las funciones sean realmente poderosas, necesitan poder comunicarse
con el resto del programa. Ahora vamos a aprender a enviarles datos y a
recibir respuestas de ellas.

1) Parámetros y argumentos: el "input"
Imaginá una cafetera. La cafetera tiene una ranura (parámetro) donde esperás
granos de café. El café real que depositás hoy (argumento) es lo que
determina el sabor.
- Parámetros: son las variables que definimos en la declaración de la
  función. Son como "huecos" o etiquetas.
- Argumentos: son los valores reales que le pasamos a la función cuando la
  llamamos.
*/

function pedirCafe(tipoDeCafe) { // 'tipoDeCafe' es el parámetro
  console.log("Preparando un " + tipoDeCafe);
}
pedirCafe("cortado");    // "cortado" es el argumento
pedirCafe("capuchino");  // misma función, otro argumento

/*
2) El retorno de valores: el "output"
Hasta ahora, algunas de nuestras funciones hacían cosas (como imprimir en
consola), pero el programa no "recuperaba" nada de ellas. Para que una
función nos devuelva un resultado que podamos guardar en una variable,
usamos la palabra clave return.

Regla de oro: cuando el motor de JavaScript encuentra un return, la función
se detiene inmediatamente. Nada de lo que escribas debajo de un return se
ejecutará.
*/

function triplicar(numero) {
  return numero * 3; // Envía el resultado hacia afuera
}

let resultadoTriple = triplicar(4); // resultadoTriple ahora vale 12
console.log(resultadoTriple);

/*
3) Funciones sin retorno explícito
¿Qué pasa si una función no tiene return? JavaScript, por defecto, hace que
esa función devuelva undefined. Estas funciones se usan generalmente para
causar un "efecto secundario" (side effect), como escribir en pantalla o
modificar una base de datos, en lugar de calcular un valor.
*/

function anotarEnConsola(texto) {
  console.log(texto);
  // No hay return: esta función devuelve undefined
}

const resultadoSinReturn = anotarEnConsola("Esta función muestra algo, pero no devuelve nada");
console.log(resultadoSinReturn); // undefined

/*
4) Función flecha: la evolución de la función expresada
Introducidas en ES6, las funciones flecha ofrecen una sintaxis más concisa
para escribir funciones anónimas. Tienen un return implícito (cuando el
cuerpo es una sola expresión), lo que las hace ideales para callbacks y
programación funcional.
*/

const multiplicar = (a, b) => a * b;
console.log(multiplicar(4, 3)); // Salida: 12

// ==========================================
// 3.2 CREACIÓN Y USO DE FUNCIONES (EJEMPLOS)
// ==========================================

/*
Ahora que vimos declaración vs expresión, parámetros/argumentos y return,
vamos a aplicarlo en funciones un poco más completas. La idea de estos
ejemplos es combinar:
- Parámetros que reciben datos de entrada (total, personas / mínima, máxima).
- Validación de esos datos antes de operar con ellos.
- return para devolver un resultado (en vez de solo hacer console.log),
  de forma que quien llama a la función pueda decidir qué hacer con ese
  valor (guardarlo, mostrarlo, seguir operando con él, etc).
*/

// Ejemplo 2: función con parámetros y validación antes de retornar
// Divide la cuenta de una cena entre las personas que fueron.
function dividirCuenta(total, personas) {
  if (personas === 0) {
    return "Tiene que haber al menos una persona";
  }
  return total / personas;
}

console.log(dividirCuenta(12000, 4)); // 3000
console.log(dividirCuenta(5000, 0));  // "Tiene que haber al menos una persona"

// Ejemplo 3: función con varios parámetros y varios return (uno por caso)
// Calcula la temperatura promedio del día y la clasifica.
function clasificarClima(minima, maxima) {
  const promedio = (minima + maxima) / 2;
  if (promedio < 10) return "Frío";
  if (promedio < 20) return "Templado";
  if (promedio < 30) return "Calor";
  return "Mucho calor";
}

console.log(clasificarClima(12, 24)); // Templado (promedio 18)

// No todo el input/output tiene que ser por consola: prompt() le pide datos
// a la persona usuaria y alert() le muestra un resultado en una ventana.
function pedirClima() {
  const minimaIngresada = parseFloat(prompt("Ingresá la temperatura mínima del día:"));
  const maximaIngresada = parseFloat(prompt("Ingresá la temperatura máxima del día:"));
  const categoria = clasificarClima(minimaIngresada, maximaIngresada);
  alert(`El clima de hoy es: ${categoria}`);
}
// Para probarla, llamá pedirClima() desde la consola del navegador.

// ==========================================
// 3.3 SCOPE: ÁMBITO GLOBAL Y LOCAL
// ==========================================

/*
Imaginá que estás escribiendo un diario personal. Tenés una libreta física
donde anotás tus pensamientos: esas notas son locales a tu libreta, solo vos
podés verlas. Pero hay cosas que son globales, como el clima: si está
lloviendo, está lloviendo para vos, para tu vecino y para cualquier persona
en la ciudad. Todos pueden "leer" ese dato.

En JavaScript el scope (o alcance) funciona así: determina la visibilidad y
accesibilidad de tus variables. Entender el scope es la diferencia entre un
código predecible y uno lleno de errores raros donde las variables parecen
cambiar de valor "por arte de magia" o "no existen" cuando intentás usarlas.

1) ¿Qué es el scope?
Es el conjunto de reglas que define dónde puede ser alcanzada una variable
dentro del código: en qué partes del programa es "visible" y se puede usar.
*/

// 2) Scope global: el "clima" de tu código
// Una variable declarada fuera de cualquier función pertenece al scope
// global. Está disponible para todo el script: cualquier función puede
// leerla.
const nombreDelCurso = "JavaScript Flex";

function mostrarCurso() {
  // Podemos acceder a la variable global desde acá adentro
  console.log("Estás cursando " + nombreDelCurso);
}
mostrarCurso(); // Estás cursando JavaScript Flex

/*
El peligro de los globales: tener demasiadas variables globales es una mala
práctica ("contaminación del scope global") porque:
- Conflictos de nombres: en un programa grande podés declarar dos cosas con
  el mismo nombre sin darte cuenta.
- Dificultad de mantenimiento: si una variable global cambia, es difícil
  rastrear qué parte del código la modificó.
*/

// 3) Scope local: tu "habitación privada"
// Se crea cada vez que definís una función o un bloque {}. Las variables
// declaradas ahí solo existen "dentro" de ese espacio.
function calcularPropina(monto) {
  let porcentaje = 0.1; // Variable LOCAL a la función
  return monto * porcentaje;
}
console.log(calcularPropina(5000)); // 500
// console.log(porcentaje); // ❌ ERROR: Uncaught ReferenceError: porcentaje is not defined

// 4) Scope de bloque: el poder de let y const
// Un bloque es cualquier cosa rodeada por llaves {}, como un if, un for o
// un while. Las variables let/const declaradas ahí solo son visibles
// dentro de esas llaves.
if (true) {
  const mensajeSecreto = "Solo existo dentro de estas llaves";
  console.log(mensajeSecreto); // Funciona
}
// console.log(mensajeSecreto); // ❌ ERROR: mensajeSecreto no está definido

/*
5) Acceso y aislamiento de datos
Regla de oro: el código puede mirar "hacia afuera" (scopes superiores), pero
no puede mirar "hacia adentro" (scopes inferiores).
*/

// Lexical scope: las funciones anidadas acceden a las variables de su
// scope exterior.
const cumpleanera = "Sofía"; // Global
function organizarFiesta() {
  const lugar = "el quincho"; // Local de organizarFiesta

  function armarInvitacion() {
    // armarInvitacion tiene acceso a su propio scope, al de
    // 'organizarFiesta' y al global
    console.log("Cumple de " + cumpleanera + " en " + lugar);
  }

  armarInvitacion();
}
organizarFiesta(); // Cumple de Sofía en el quincho

// Shadowing: una variable local con el mismo nombre que una global la
// "sombrea" dentro de su propio scope, sin modificar la global.
const bebida = "agua"; // Global

function pedirBebida() {
  const bebida = "jugo de naranja"; // Local (shadowing)
  console.log(bebida); // Imprime "jugo de naranja"
}
pedirBebida();
console.log(bebida); // Imprime "agua" (la global no fue modificada)

// Extra: var vs let dentro de un bloque
// var tiene scope de función (o global), no de bloque: "se escapa" del if.
// let sí respeta el scope de bloque.
if (true) {
  var frutaConVar = "manzana";
  let frutaConLet = "banana";
  console.log(frutaConVar, frutaConLet); // Ambas funcionan acá adentro
}
console.log(frutaConVar); // ⚠️ Funciona (peligroso): var se escapó del bloque
// console.log(frutaConLet); // ❌ ERROR: frutaConLet no está definido acá afuera

/*
6) Síntesis
- Scope global: variables fuera de cualquier función o bloque. Accesibles
  desde cualquier parte.
- Scope local / de función: variables dentro de una función. Solo existen
  mientras la función se ejecuta.
- Scope de bloque: variables let/const dentro de { }. Solo existen dentro
  de esas llaves.
- Transparencia: las funciones internas ven las variables de sus "padres",
  pero los padres no ven las variables de sus "hijos".
*/

// ==========================================
// 3.4 FUNCIONES ANÓNIMAS Y FLECHA (REPASO OPCIONAL)
// ==========================================

/*
Las funciones flecha ya aparecieron en el punto 4 de "Parámetros, argumentos
y retorno de valores" (el ejemplo de multiplicar). Esta sección es refuerzo/repaso
opcional del mismo concepto, no teoría nueva:
- Las funciones anónimas no tienen nombre y se suelen guardar en variables o usar como argumentos.
- Las funciones flecha (arrow) tienen una sintaxis más compacta y no tienen su propio "this".
- Son útiles para callbacks o funciones simples.
*/

// Arrow function para calcular el área de un rectángulo
const calcularAreaRectangulo = (base, altura) => base * altura;
console.log(calcularAreaRectangulo(4, 5)); // 20

// Arrow function con un solo parámetro: no hacen falta los paréntesis
const felicitar = alumno => `¡Felicitaciones, ${alumno}!`;
console.log(felicitar("Tomás"));  // ¡Felicitaciones, Tomás!
console.log(felicitar("Lucía"));  // ¡Felicitaciones, Lucía!
console.log(felicitar("Bruno"));  // ¡Felicitaciones, Bruno!

// Comparación: la MISMA tarea (pasar horas a minutos) escrita de las 3 formas
function horasAMinutosTradicional(horas) {
  return horas * 60;
}

const horasAMinutosAnonima = function (horas) {
  return horas * 60;
};

const horasAMinutosFlecha = horas => horas * 60;

console.log(horasAMinutosTradicional(2)); // 120
console.log(horasAMinutosAnonima(2));     // 120
console.log(horasAMinutosFlecha(2));      // 120

// ✅ 3.5 Actividad práctica
// Consigna: Crear un algoritmo utilizando funciones con entrada de datos, procesamiento y salida

// 🟢 Parte 1 - Crear funciones que soliciten los datos de entrada
// Una función puede devolver un solo valor con return, así que usamos una
// función para pedir el nombre y otra para pedir las horas de estudio.
function solicitarNombre() {
  return prompt("¿Cuál es tu nombre?");
}

function solicitarHorasDeEstudio() {
  return parseInt(prompt("¿Cuántas horas por semana estudiás JavaScript?"));
}

// 🟢 Parte 2 - Crear una función que procese la información obtenida
const procesarHoras = (horas) => {
  if (horas < 3) return "te conviene dedicarle un poco más de tiempo";
  if (horas >= 3 && horas < 8) return "vas a muy buen ritmo";
  return "¡le estás poniendo muchísima dedicación!";
};

// 🟢 Parte 3 - Crear una función para mostrar el resultado final
const mostrarResultadoFinal = function (usuario, evaluacion) {
  return `Hola ${usuario}, ${evaluacion}`;
};

// Función para iniciar la actividad completa
function iniciarActividad() {
  console.log("🚀 Iniciando actividad completa...");

  const nombre = solicitarNombre();
  const horas = solicitarHorasDeEstudio();

  if (!nombre || isNaN(horas)) {
    console.log("❌ Datos inválidos ingresados");
    return;
  }

  console.log(`📝 Paso 1 - Entrada: Nombre: "${nombre}", Horas: ${horas}`);

  const evaluacion = procesarHoras(horas);
  console.log(`✅ Paso 2 - Procesamiento: ${horas} horas → ${evaluacion}`);

  const resultado = mostrarResultadoFinal(nombre, evaluacion);
  console.log(`🎯 Paso 3 - Resultado: ${resultado}`);
  alert(resultado);
}
// Para probarla, llamá iniciarActividad() desde la consola del navegador.

// ==========================================
// DEMOSTRACIONES AUTOMÁTICAS
// ==========================================

// Demostración de scope en bucles (var vs let dentro de un setTimeout)
console.log("Scope en bucles:");

// Problema con var: todas las callbacks comparten la misma variable
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(`var i: ${i}`); // siempre imprime 3
  }, 100);
}

// Solución con let: cada vuelta del ciclo tiene su propia variable
for (let j = 0; j < 3; j++) {
  setTimeout(() => {
    console.log(`let j: ${j}`); // imprime 0, 1, 2
  }, 100);
}

// Demostración de arrow functions combinadas con un bucle for
const doble = num => num * 2;
const esPar = num => num % 2 === 0;

let sumaTotal = 0;

for (let n = 1; n <= 5; n++) {
  console.log(`Número: ${n} | Doble: ${doble(n)} | ¿Es par?: ${esPar(n)}`);
  sumaTotal = sumaTotal + n;
}

console.log(`Suma total del 1 al 5: ${sumaTotal}`);

