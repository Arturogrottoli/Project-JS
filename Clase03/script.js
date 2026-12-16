// ==========================================
// REPASO CLASE 2: condicionales (if, switch) y bucles (for, while, do...while)
// ==========================================

/*
Antes de arrancar con funciones, repasamos rápido los temas de la clase
anterior (condicionales y ciclos) con ejemplos cotidianos y sencillos. Los
vamos a seguir usando todo el tiempo, ahora DENTRO de las funciones.

if / else if / else:
Permiten ejecutar distintos bloques de código según se cumpla una condición.
JavaScript evalúa las condiciones de arriba hacia abajo y ejecuta el primer
bloque cuya condición sea verdadera; si ninguna se cumple, ejecuta el "else".
- Solo se ejecuta UN bloque: en cuanto una condición da true, los else if
  que siguen ni se miran.
- Por eso el orden importa: conviene ir de la condición más restrictiva a
  la más general (fijate que en la nota primero preguntamos "< 4" y después
  "< 7"; si fuera al revés, un 2 entraría en "Aprobado").
- El "else" es opcional y no lleva condición: es el "en cualquier otro caso".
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

// Repaso 2: switch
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
4) break: significa "cortar". Le dice a JavaScript: "ya terminé con este
   caso, salí del switch". La ejecución sigue en la primera línea que está
   DESPUÉS de la llave de cierre } del switch.
   ¿Por qué hace falta? Porque el switch funciona como un tobogán: una vez
   que encuentra el case que coincide, "entra" ahí y sigue bajando línea
   por línea. Si no hay un break que lo frene, ejecuta TAMBIÉN el código de
   los case de abajo, ¡aunque no coincidan! (esto se llama "fall-through"
   o "caída"). Por eso, como regla: cada case termina con su break.
   La excepción a propósito: varios case seguidos SIN código en el medio,
   para que compartan el mismo resultado (como sábado y domingo abajo).
5) default: significa "por defecto" o "en cualquier otro caso". Es el
   plan B: se ejecuta cuando el valor NO coincidió con ningún case.
   - Es como el "else" del if, y tampoco lleva valor al lado.
   - Es opcional, pero es buena práctica ponerlo: así el programa siempre
     responde algo, incluso si llega un valor inesperado (un error de
     tipeo, una mayúscula, un dato que no contemplamos).
   - Va al final, por eso no necesita break: después de él ya no hay nada
     más que ejecutar.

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

  // default = "en cualquier otro caso". Si diaSemana no coincidió con
  // ninguno de los case de arriba (lunes, martes, jueves, viernes, o
  // cualquier otro texto, incluso "Sábado" con mayúscula), se ejecuta esto.
  // No lleva break porque es el último: después ya termina el switch.
  default:
    console.log("Es un día de semana");
}
// Probá cambiar diaSemana por "domingo", "lunes" o "Sábado" (con mayúscula)
// y fijate qué se imprime en cada caso.

// ¿Qué pasa si nos OLVIDAMOS un break? Mirá este semáforo:
const colorSemaforo = "amarillo";

switch (colorSemaforo) {
  case "verde":
    console.log("Avanzá");
    break;
  case "amarillo":
    console.log("Precaución");
    // ❌ ¡Falta el break acá!
  case "rojo":
    console.log("Frená");
    break;
  default:
    console.log("Semáforo descompuesto");
}
// Se imprime:
//   Precaución
//   Frená        ← ¡esto no debería salir! "Cayó" al case de abajo
// 👉 Agregá el break que falta y volvé a probar: ahora solo sale "Precaución".
// 👉 Probá también con colorSemaforo = "azul": como no coincide con ningún
//    case, se ejecuta el default.


// Repaso 3: bucle for
/*
El for repite un bloque de código una cantidad de veces que conocemos de
antemano. Entre los paréntesis tiene 3 partes separadas por punto y coma:
  for (inicio; condición; actualización) { ... }
1) Inicio (let i = 1): se ejecuta UNA sola vez, al principio. Crea la
   variable contadora.
2) Condición (i <= 10): se revisa ANTES de cada vuelta. Si es true, se
   ejecuta el bloque; si es false, el ciclo termina.
3) Actualización (i++): se ejecuta al FINAL de cada vuelta. i++ es lo
   mismo que i = i + 1.
Cada repetición del bloque se llama "iteración".
*/
// Ejemplo: la tabla del 5. La variable i arranca en 1, se repite mientras
// sea menor o igual a 10, y en cada vuelta aumenta en 1 (i++).
console.log("Tabla del 5:");

/*
Ojo con las comillas de abajo: no son " ni ', son BACKTICKS ` (comillas
invertidas). Un texto escrito entre backticks se llama "template literal"
(plantilla de texto) y nos deja meter variables y cuentas DENTRO del texto
con ${ }.

Comparalo con la concatenación con + que veníamos usando:
  "5 x " + i + " = " + (5 * i)    → muchas comillas y signos +, fácil de equivocarse
  `5 x ${i} = ${5 * i}`           → se lee igual a como va a quedar el resultado

- Todo lo que está entre ${ } se calcula y se reemplaza por su valor.
  Si i vale 3, `5 x ${i} = ${5 * i}` queda "5 x 3 = 15".
- Adentro de ${ } puede ir una variable o una cuenta.
- Con comillas normales NO funciona: "5 x ${i}" imprime literalmente ${i}.

¿Para qué los usamos? ¿Cuándo conviene ponerlos?
Cada vez que tenemos que ARMAR un texto mezclando partes fijas con datos
que cambian (variables, resultados de cuentas). Por ejemplo, un mensaje
con el nombre del usuario, un precio calculado, un resultado del for...
Las ventajas frente a la concatenación con +:
  1) Es más fácil de leer: el texto se ve tal cual va a salir.
  2) Es más difícil equivocarse: no hay que abrir y cerrar comillas
     a cada rato ni acordarse de los espacios antes y después de cada +.
  3) Las cuentas se hacen directo adentro de ${ }, sin paréntesis extra.
     Ojo: con + y sin paréntesis, "Total: " + 2 + 3 da "Total: 23",
     porque junta los textos en vez de sumar. Con `Total: ${2 + 3}` da
     "Total: 5".
  4) Permiten escribir textos de VARIAS líneas, solo apretando Enter
     adentro de los backticks (con comillas normales eso da error).
Si el texto es fijo y no tiene ninguna variable ("Hola"), da lo mismo
usar comillas normales o backticks.

¿Cómo se escribe el ` en el teclado? 
- Teclado latinoamericano: AltGr + la tecla } (la que está abajo del +,
  al lado de la {). Aparece recién al tocar la barra espaciadora después.
- Teclado español (España): la tecla ` ^ (a la derecha de la P) + espacio.
- En cualquier teclado de Windows: Alt + 96 en el teclado numérico.
*/

// Mini ejemplo: el mismo mensaje armado de las dos formas
const alumnoTemplate = "Juan";
const horasTemplate = 3;
console.log("Hola " + alumnoTemplate + ", estudiaste " + horasTemplate + " horas"); // con +
console.log(`Hola ${alumnoTemplate}, estudiaste ${horasTemplate} horas`);           // con backticks
// Las dos imprimen lo mismo, pero la segunda se lee mucho mejor.

// La trampa de las cuentas con +:
console.log("Total: " + 2 + 3);  // Total: 23 ❌ junta los textos
console.log(`Total: ${2 + 3}`);  // Total: 5  ✅ primero suma, después arma el texto

for (let i = 1; i <= 10; i++) {
  console.log(`5 x ${i} = ${5 * i}`);
}

// Repaso 4: bucle while
/*
El while repite un bloque MIENTRAS la condición sea verdadera. Solo tiene
la condición entre paréntesis: el inicio va antes del ciclo y la
actualización va adentro del bloque.
- ¿Cuándo usar while en vez de for? Cuando no sabemos de antemano cuántas
  vueltas va a dar (por ejemplo: "seguir pidiendo un dato hasta que sea
  válido").
- ¡Cuidado con el ciclo infinito! Si nunca actualizamos la variable de la
  condición (acá, contador--), la condición siempre es true y el programa
  se queda trabado repitiendo para siempre.
- Si la condición es false desde el principio, el bloque no se ejecuta
  ni una vez.
*/
console.log("Cuenta regresiva:");
let contador = 3;

while (contador > 0) {
  console.log(contador);
  contador--;
}
console.log("¡Despegue!");

// Repaso 5: bucle do...while
/*
El do...while es "primo" del while, con una diferencia clave: PRIMERO
ejecuta el bloque y DESPUÉS revisa la condición.
  do {
    // instrucciones
  } while (condición);
- Por eso el bloque se ejecuta SIEMPRE al menos una vez, aunque la
  condición sea false desde el principio (el while, en ese caso, no
  ejecutaría nada).
- Es ideal cuando primero hay que HACER algo para después poder
  preguntar: por ejemplo, pedir un dato con prompt y repetir mientras
  sea inválido.
- Ojo: después del while (condición) va punto y coma.
*/
// Ejemplo: una alcancía. Cada semana guardamos $2000 hasta juntar $10000.
// Primero guardamos (hacemos) y recién después revisamos si ya llegamos.
let ahorro = 0;
let semana = 0;

do {
  semana++;
  ahorro = ahorro + 2000;
  console.log(`Semana ${semana}: llevo $${ahorro}`);
} while (ahorro < 10000);
console.log(`¡Llegué a $${ahorro} en ${semana} semanas! 🐷`);

// Uso típico con prompt: pedir un dato hasta que sea válido
// (descomentá para probar)
// let clave;
// do {
//   clave = prompt("Ingresá la clave (pista: es 1234):");
// } while (clave !== "1234");
// console.log("¡Clave correcta!");

// Comparación: con la condición false desde el arranque...
let intentos = 10;
while (intentos < 3) {
  console.log("while: esto NO se imprime");
}
do {
  console.log("do...while: esto se imprime UNA vez igual");
} while (intentos < 3);


// ==========================================
// INTRODUCCIÓN A FUNCIONES
// ==========================================

/*
¿Qué es una función?
Una función es un bloque de código reutilizable que agrupa instrucciones para
realizar una tarea específica. En vez de escribir la misma lógica muchas
veces, la escribimos una sola vez dentro de una función y la "llamamos" cada
vez que la necesitamos.

Una forma de pensarla: una función es como una receta. La receta se escribe
una vez (definición) y después se puede cocinar todas las veces que
queramos (llamada). Escribir la receta no cocina nada: hay que seguirla.

¿Para qué se usan?
- Reutilizar código: escribimos la lógica una vez y la usamos muchas veces.
- Modularizar: dividimos un problema grande en piezas chicas y manejables.
- Abstraer: usamos una función (ej: enviarEmail()) sin necesidad de recordar
  cada línea de código interna cada vez que la llamamos.
- Mantener: si hay que corregir o cambiar algo, se cambia en un solo lugar
  (dentro de la función) y el cambio impacta en todos lados donde se usa.

Dos momentos clave de toda función:
1) Definirla: le decimos a JavaScript qué tiene que hacer. Acá todavía NO
   se ejecuta nada.
2) Llamarla (o "invocarla"): escribimos su nombre seguido de paréntesis,
   por ejemplo holaMundo(). Recién ahí se ejecuta el código de adentro.
   Si escribimos el nombre sin paréntesis, no se ejecuta.

Ya veníamos usando funciones sin saberlo: console.log(), prompt(),
alert() y parseFloat() son funciones que ya trae JavaScript. Ahora vamos a
aprender a crear las nuestras.
*/

// Ejemplo básico: el clásico "Hola Mundo" dentro de una función
function holaMundo() {
  console.log("¡Hola Mundo!");
}

// Para que el código de la función se ejecute, hay que "llamarla"
holaMundo();

// Ejemplo básico matemático: la misma idea, con una suma simple
function mostrarSuma() {
  console.log(5 + 3);
}
mostrarSuma(); // 8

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
/*
Partes de una declaración de función:
  function nombreDeLaFuncion(parametros) {
    // cuerpo: las instrucciones que se ejecutan al llamarla
  }
- function: palabra reservada que le avisa a JavaScript que viene una función.
- Nombre: conviene que sea un verbo que describa lo que hace (mostrarPrecioConIva,
  calcularTotal, mostrarResultado) y se escribe en camelCase, igual que las
  variables.
- Paréntesis (): adentro van los parámetros (los datos que recibe). Si no
  recibe ninguno, igual se escriben vacíos.
- Llaves {}: delimitan el cuerpo de la función.
*/
// Ejemplo: mostrar el precio de un producto con el IVA (21%) incluido.
// La escribimos una vez y la usamos con todos los precios que queramos.
function mostrarPrecioConIva(precio) {
  const precioConIva = precio * 1.21;
  console.log("Precio sin IVA: $" + precio + " → con IVA: $" + precioConIva);
}
mostrarPrecioConIva(1000); // Precio sin IVA: $1000 → con IVA: $1210
mostrarPrecioConIva(2500); // Precio sin IVA: $2500 → con IVA: $3025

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
// Ejemplo: calcular la propina (10%) de la cuenta en un restaurante.
const mostrarPropina = function (cuenta) {
  console.log("Propina sugerida: $" + cuenta * 0.1);
};
mostrarPropina(20000); // Propina sugerida: $2000

/*
Características principales de la expresión de función:
- Pueden ser anónimas: la función después del "=" no tiene nombre propio,
  se la conoce por el nombre de la variable (mostrarPropina).
- No tienen hoisting de la misma manera: no se puede llamar a esta función
  antes de la línea donde fue definida.
- Llevan punto y coma al final (después de la llave de cierre), porque en
  realidad es una asignación a una variable, igual que const x = 5;
- Se suelen guardar en const, para que la variable no se pueda reasignar
  por error y perder la función.

¿Cuál conviene usar? Las dos hacen lo mismo. La diferencia principal está
en el hoisting (lo vemos a continuación). Lo importante es elegir un estilo
y ser consistentes dentro del mismo proyecto.
*/

// 4) El concepto de Hoisting: el "truco de magia" de JavaScript
/*
"Hoisting" significa "elevación". Es un comportamiento de JavaScript que
explica por qué algunas funciones se pueden usar ANTES de la línea donde
están escritas, y otras no.

¿Qué pasa por detrás?
JavaScript no ejecuta el archivo de una sola vez. Lo hace en 2 pasos:
  1) Primera pasada (preparación): lee todo el archivo SIN ejecutar nada
     y va anotando lo que se declara. Las declaraciones de función
     (function nombre() {...}) se registran COMPLETAS: nombre + código.
  2) Segunda pasada (ejecución): recién ahora corre el código línea por
     línea, de arriba hacia abajo.
Como en el paso 1 ya anotó las funciones declaradas, en el paso 2 las
conoce aunque estén escritas más abajo. Es como si JavaScript las
"subiera" (las elevara) al principio del archivo: de ahí el nombre.

Una analogía: es como el índice de un libro. Antes de leer, JavaScript
arma un índice con todas las funciones declaradas; entonces, si en la
página 1 le pedimos una que está en la página 50, ya sabe dónde
encontrarla.

¿Y con las funciones expresadas (const nombre = function...)?
Ahí la función es un VALOR que se guarda en una variable, y ese valor
recién se asigna cuando la ejecución llega a esa línea. JavaScript sabe
que la variable existe, pero todavía está "vacía" (sin inicializar):
si la llamamos antes, da error. Lo mismo pasa con las funciones flecha.

Resumen:
  - function nombre() {...}          → se puede llamar antes ✅
  - const nombre = function () {...} → solo después de definirla ❌
  - const nombre = () => {...}       → solo después de definirla ❌

Buena práctica: aunque el hoisting lo permita, conviene SIEMPRE definir
las funciones antes de usarlas. El código se lee de arriba hacia abajo y
así es más fácil de entender para cualquiera (incluso para nosotros en
unas semanas).
*/

// Función declarada: se puede llamar ANTES de que aparezca escrita en el archivo
avisarHorario();
function avisarHorario() {
  console.log("La clase empieza a las 19 hs.");
}
// Esto funciona por el hoisting, pero no es recomendado: llamar a una
// función antes de declararla arruina el orden de lectura del código.

// Función expresada: NO se puede llamar antes de ser definida
// prepararMate(); // ❌ Error: "Cannot access 'prepararMate' before initialization"
// El mensaje lo dice clarito: "no se puede acceder a prepararMate antes de
// inicializarla", o sea, antes de que la línea del const le guarde la función.
// 👉 Descomentá la línea de arriba para ver el error en la consola.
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
Imaginá que llamás a una pizzería. El que atiende tiene una comanda con
un espacio en blanco que dice "Gusto: ______". Ese espacio es el
PARÁMETRO: la pizzería sabe que siempre le van a decir un gusto, pero no
cuál. Cuando vos decís "muzzarella", eso es el ARGUMENTO: el dato real
que llena el espacio en ese pedido. El cocinero hace siempre lo mismo
(la misma función), pero la pizza que sale depende de lo que pediste.
- Parámetros: son las variables que definimos en la declaración de la
  función. Son como "huecos" o etiquetas.
- Argumentos: son los valores reales que le pasamos a la función cuando la
  llamamos.

Algunas reglas a tener en cuenta:
- Dentro de la función, el parámetro se usa como una variable más, que
  toma el valor del argumento que le pasaron.
- Una función puede tener varios parámetros separados por coma, por
  ejemplo (total, personas). Los argumentos se asignan EN ORDEN: el
  primer argumento va al primer parámetro, el segundo al segundo, etc.
- Si llamamos a la función sin pasarle un argumento, ese parámetro vale
  undefined.
- Gracias a los parámetros, la misma función sirve para distintos datos:
  no hace falta una función para cada gusto de pizza, alcanza con una que
  reciba el gusto.
*/

function pedirPizza(gusto) { // 'gusto' es el parámetro
  console.log("Saliendo una pizza de " + gusto + " 🍕");
}
pedirPizza("muzzarella"); // "muzzarella" es el argumento
pedirPizza("napolitana"); // misma función, otro argumento

/*
2) El retorno de valores: el "output"
Hasta ahora, algunas de nuestras funciones hacían cosas (como imprimir en
consola), pero el programa no "recuperaba" nada de ellas. Para que una
función nos devuelva un resultado que podamos guardar en una variable,
usamos la palabra clave return.

Regla de oro: cuando el motor de JavaScript encuentra un return, la función
se detiene inmediatamente. Nada de lo que escribas debajo de un return se
ejecutará.

Diferencia clave entre console.log y return:
- console.log MUESTRA un valor en la consola, pero el programa no lo puede
  volver a usar.
- return DEVUELVE el valor a quien llamó la función. Ese valor se puede
  guardar en una variable, usar en una cuenta, en un if o pasarlo a otra
  función.
Pensalo así: llamar a una función con return es como hacerle una pregunta;
el return es la respuesta, y la llamada "se reemplaza" por ese valor.
Por ejemplo, triplicar(4) + 1 es lo mismo que 12 + 1.

Una función devuelve UN solo valor con return.

¿Qué se puede devolver?
- Cualquier tipo de dato: un número, un texto (string), un booleano
  (true / false), etc.
- También el resultado de una expresión: return precio * 2; primero
  calcula la cuenta y después devuelve el resultado.
- Si escribimos return; solo (sin nada al lado), la función se corta y
  devuelve undefined.

¿Qué pasa con el valor devuelto?
Si llamamos a la función y no hacemos nada con lo que devuelve (no lo
guardamos, no lo mostramos, no lo usamos), ese valor se pierde. El return
no muestra nada por sí solo: si queremos verlo, hay que hacer, por
ejemplo, console.log(triplicar(4)).
*/

// Ejemplo A: el valor devuelto se guarda en una variable
function triplicar(numero) {
  return numero * 3; // Envía el resultado hacia afuera
}

let resultadoTriple = triplicar(4); // resultadoTriple ahora vale 12
console.log(resultadoTriple);

// La llamada se puede usar directamente dentro de una cuenta:
console.log(triplicar(4) + 1); // 13 (es lo mismo que 12 + 1)

// Ejemplo B: devolver un texto
// Recibe un nombre y un apellido, y devuelve los dos juntos.
function armarNombreCompleto(nombre, apellido) {
  return nombre + " " + apellido;
}

const nombreCompleto = armarNombreCompleto("Lionel", "Messi");
console.log(nombreCompleto); // Lionel Messi

// Como lo devuelve, lo podemos seguir usando en otro texto:
console.log("El 10 de la Selección es " + nombreCompleto); // El 10 de la Selección es Lionel Messi

// Ejemplo C: devolver un booleano (true / false)
// La comparación edad >= 18 ya da true o false, así que la devolvemos directo.
function esMayorDeEdad(edad) {
  return edad >= 18;
}

console.log(esMayorDeEdad(25)); // true
console.log(esMayorDeEdad(15)); // false

// Y como devuelve true o false, la podemos usar como condición de un if:
const edadCliente = 20;
if (esMayorDeEdad(edadCliente)) {
  console.log("Puede comprar la entrada");
} else {
  console.log("Necesita venir con un adulto");
}

// Ejemplo D: usar lo que devuelve una función como argumento de otra
function calcularPrecioConEnvio(precio) {
  return precio + 1500; // el envío cuesta $1500
}

function aplicarDescuento(precio) {
  return precio * 0.9; // 10% de descuento
}

// Primero se resuelve calcularPrecioConEnvio(8500), que devuelve 10000,
// y ese 10000 se le pasa a aplicarDescuento, que devuelve 9000.
const precioFinal = aplicarDescuento(calcularPrecioConEnvio(8500));
console.log("Precio final: $" + precioFinal); // Precio final: $9000

// Ejemplo E: lo que está debajo del return NUNCA se ejecuta
function probarReturn() {
  return "Esto sí se devuelve";
  console.log("Esto nunca se va a ver"); // código inalcanzable
}
console.log(probarReturn()); // Esto sí se devuelve

// Ejemplo F: console.log vs return, lado a lado
function mostrarDoble(numero) {
  console.log(numero * 2); // solo MUESTRA, no devuelve nada
}

function devolverDoble(numero) {
  return numero * 2; // DEVUELVE el valor para poder usarlo
}

const conLog = mostrarDoble(5);       // imprime 10, pero conLog vale undefined
const conReturn = devolverDoble(5);   // no imprime nada, pero conReturn vale 10
console.log(conLog, conReturn);       // undefined 10

/*
3) Funciones sin retorno explícito
¿Qué pasa si una función no tiene return? JavaScript, por defecto, hace que
esa función devuelva undefined. Estas funciones se usan generalmente para
causar un "efecto secundario" (side effect), como escribir en pantalla o
modificar una base de datos, en lugar de calcular un valor.

¿Cómo decidir? Si la función tiene que CALCULAR algo que después vamos a
usar, lleva return. Si solo tiene que HACER algo (mostrar un mensaje,
avisar algo), puede no tenerlo.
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

Cómo se arma una función flecha a partir de una expresión de función:
  const multiplicar = function (a, b) { return a * b; };
  const multiplicar = (a, b) => { return a * b; };   // sacamos "function" y agregamos =>
  const multiplicar = (a, b) => a * b;               // una sola expresión: sin llaves ni return
Reglas de la sintaxis corta:
- Si el cuerpo es una sola expresión, podemos sacar las llaves y el return:
  el resultado se devuelve solo (return implícito).
- Si el cuerpo tiene varias líneas, hay que poner llaves y escribir el
  return a mano.
- Si tiene un solo parámetro, los paréntesis son opcionales: x => x * 2.
- Si no tiene parámetros, los paréntesis son obligatorios: () => "Hola".
*/

const multiplicar = (a, b) => a * b;
console.log(multiplicar(4, 3)); // Salida: 12

// Con UN solo parámetro: los paréntesis son opcionales
const calcularIva = precio => precio * 0.21;
console.log(calcularIva(1000)); // 210

// SIN parámetros: los paréntesis vacíos son obligatorios
const obtenerSaludo = () => "¡Buenas noches, comisión!";
console.log(obtenerSaludo()); // ¡Buenas noches, comisión!

// Con VARIAS líneas: van las llaves y el return se escribe a mano
const calcularPromedio = (nota1, nota2) => {
  const suma = nota1 + nota2;
  return suma / 2;
};
console.log(calcularPromedio(7, 9)); // 8

// ==========================================
// 3.2 CREACIÓN Y USO DE FUNCIONES (EJEMPLOS)
// ==========================================

/*
Ahora que vimos declaración vs expresión, parámetros/argumentos y return,
vamos a aplicarlo en funciones un poco más completas. La idea de estos
ejemplos es combinar:
- Parámetros que reciben datos de entrada (total, personas / notaExamen).
- Validación de esos datos antes de operar con ellos.
- return para devolver un resultado (en vez de solo hacer console.log),
  de forma que quien llama a la función pueda decidir qué hacer con ese
  valor (guardarlo, mostrarlo, seguir operando con él, etc).

Buenas prácticas al crear funciones:
- Que cada función haga UNA sola tarea y la haga bien. Si una función
  hace demasiadas cosas, conviene dividirla en varias más chicas.
- Validar los datos antes de usarlos: ¿qué pasa si me pasan un 0, un
  texto vacío o algo que no es un número? Es mejor contemplarlo.
- Un return temprano (adentro de un if) sirve para cortar la función
  cuando los datos no son válidos, sin tener que escribir un else.
- Varios return en una misma función están permitidos: se ejecuta el
  primero al que se llegue y la función termina ahí.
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

// Ejemplo 3: varios return (uno por caso)
// Es el mismo if / else if / else del Repaso 1 (la nota del examen), pero
// ahora metido dentro de una función. Diferencias con el repaso:
// - La nota llega por parámetro, así que podemos clasificar CUALQUIER nota
//   llamando a la función, sin repetir los if cada vez.
// - En vez de hacer console.log, la función DEVUELVE el resultado con
//   return, y quien la llama decide qué hacer con él.
// - Como cada return corta la función, no hacen falta los else: si la nota
//   es menor a 4, devuelve "Desaprobado" y ya no mira lo de abajo.
function clasificarNota(notaExamen) {
  if (notaExamen < 4) return "Desaprobado";
  if (notaExamen < 7) return "Aprobado";
  return "Promocionado";
}

console.log(clasificarNota(2));   // Desaprobado
console.log(clasificarNota(6.5)); // Aprobado
console.log(clasificarNota(9));   // Promocionado

// Igual que en el repaso, pedimos la nota con prompt() y la convertimos a
// número con parseFloat. Ahora, en vez de escribir todos los if acá,
// le pasamos la nota a la función y ella nos devuelve el resultado.
const notaIngresada = parseFloat(prompt("Ingresá otra nota del examen (0 a 10):"));
console.log(clasificarNota(notaIngresada));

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

En JavaScript hay tres niveles principales:
- Global: fuera de cualquier función o bloque.
- De función (local): dentro de una función.
- De bloque: dentro de unas llaves {} (if, for, while...), con let y const.
Cuando usamos una variable, JavaScript la busca primero en el scope donde
estamos; si no la encuentra, sale a buscarla al scope de "afuera", y así
hasta llegar al global. Si no está en ningún lado, da error
(ReferenceError: ... is not defined).
*/

// 2) Scope global: el "clima" de tu código
// Una variable declarada fuera de cualquier función pertenece al scope
// global. Está disponible para todo el script: cualquier función puede
// leerla.
const nombreTienda = "Mi Tienda Online";

function mostrarSaludoTienda() {
  // Podemos acceder a la variable global desde acá adentro
  console.log("Bienvenido a " + nombreTienda);
}
mostrarSaludoTienda(); // Bienvenido a Mi Tienda Online

// Una variable global no solo se puede LEER desde las funciones: si es
// let, también se puede MODIFICAR. Y ese cambio se "traslada" a todo el
// programa: todos ven el valor nuevo.
let stockRemeras = 10; // global

function venderRemera() {
  stockRemeras = stockRemeras - 1; // modifica la variable GLOBAL
  console.log("Vendí una remera. Quedan: " + stockRemeras);
}

function mostrarStock() {
  console.log("Stock actual de remeras: " + stockRemeras);
}

venderRemera(); // Vendí una remera. Quedan: 9
venderRemera(); // Vendí una remera. Quedan: 8
mostrarStock(); // Stock actual de remeras: 8 → otra función ya ve el cambio
console.log("Desde afuera: " + stockRemeras); // Desde afuera: 8 → y desde afuera también

// ⚠️ El problema: cualquier función puede cambiarla, incluso por error.
function cargarStockDePrueba() {
  stockRemeras = 0; // alguien la "pisó" para hacer una prueba...
}
cargarStockDePrueba();
venderRemera(); // Vendí una remera. Quedan: -1 😱 ¡stock negativo!
// En un archivo con cientos de líneas, encontrar QUIÉN cambió la variable
// es muy difícil. Por eso hay que usar las globales con cuidado.

/*
El peligro de los globales: tener demasiadas variables globales es una mala
práctica ("contaminación del scope global") porque:
- Conflictos de nombres: en un programa grande podés declarar dos cosas con
  el mismo nombre sin darte cuenta.
- Dificultad de mantenimiento: si una variable global cambia, es difícil
  rastrear qué parte del código la modificó.
Regla práctica: declarar las variables en el scope más chico posible, es
decir, lo más cerca de donde se usan. Las globales, solo para datos que
de verdad tiene que conocer todo el programa (como el nombre de la tienda).
*/

// 3) Scope local: tu "habitación privada"
// Se crea cada vez que definís una función o un bloque {}. Las variables
// declaradas ahí solo existen "dentro" de ese espacio.
// Las variables locales de una función se crean cada vez que la función
// se llama y desaparecen cuando termina. Los parámetros también son
// variables locales: 'precio' solo existe dentro de calcularDescuento.
// Ventaja: dos funciones distintas pueden tener una variable local con el
// mismo nombre sin pisarse entre sí.
function calcularDescuento(precio) {
  let descuento = 0.15; // Variable LOCAL a la función
  return precio * descuento;
}
console.log(calcularDescuento(200)); // 30
// console.log(descuento); // ❌ ERROR: Uncaught ReferenceError: descuento is not defined

// Comparación con el ejemplo de las remeras, pero ahora con una variable LOCAL.
function venderGorra() {
  let stockGorras = 10; // local: se crea de nuevo CADA VEZ que se llama
  stockGorras = stockGorras - 1;
  console.log("Vendí una gorra. Quedan: " + stockGorras);
}

venderGorra(); // Vendí una gorra. Quedan: 9
venderGorra(); // Vendí una gorra. Quedan: 9 → ¡otra vez 9! arranca de 10 en cada llamada
// console.log(stockGorras); // ❌ ERROR: ReferenceError: stockGorras is not defined
// 👉 Descomentá la línea de arriba para ver el error: desde afuera no existe.

/*
Resumen de la comparación:
                         GLOBAL (stockRemeras)     LOCAL (stockGorras)
  ¿Dónde se declara?     afuera de todo            adentro de la función
  ¿Quién la puede usar?  todo el programa          solo esa función
  ¿Guarda los cambios?   sí, se acumulan           no, se reinicia en cada llamada
  ¿Desde afuera?         se ve el valor nuevo      ReferenceError
  ¿Riesgo?               otra función la pisa      ninguna otra la puede tocar
*/

// 4) Scope de bloque: el poder de let y const
// Un bloque es cualquier cosa rodeada por llaves {}, como un if, un for o
// un while. Las variables let/const declaradas ahí solo son visibles
// dentro de esas llaves.
if (true) {
  const mensajeBloque = "Hola, solo existo dentro de este bloque";
  console.log(mensajeBloque); // Funciona
}
// console.log(mensajeBloque); // ❌ ERROR: mensajeBloque no está definido

/*
5) Acceso y aislamiento de datos
Regla de oro: el código puede mirar "hacia afuera" (scopes superiores), pero
no puede mirar "hacia adentro" (scopes inferiores).

Imaginalo como cajas dentro de cajas: desde adentro de una caja chica se
ve todo lo que hay en las cajas que la contienen, pero desde afuera no se
puede ver lo que hay adentro de una caja cerrada.
- Lexical scope (scope léxico): lo que una función puede ver depende de
  DÓNDE está escrita en el código, no de dónde se la llama.
- Shadowing (sombreado): si adentro declaramos una variable con el mismo
  nombre que una de afuera, adentro "gana" la de adentro, y la de afuera
  queda intacta.
*/

// Lexical scope: las funciones anidadas acceden a las variables de su
// scope exterior.
const usuarioLogueado = "María"; // Global
function funcionExterna() {
  const saludo = "Buen día"; // Local de funcionExterna

  function funcionInterna() {
    // funcionInterna tiene acceso a su propio scope, al de
    // 'funcionExterna' y al global
    console.log(saludo, usuarioLogueado);
  }

  funcionInterna();
}
funcionExterna(); // Buen día María

// Shadowing: una variable local con el mismo nombre que una global la
// "sombrea" dentro de su propio scope, sin modificar la global.
const animalFavorito = "perro"; // Global

function cambiarAnimal() {
  const animalFavorito = "gato"; // Local (shadowing)
  console.log(animalFavorito); // Imprime "gato"
}
cambiarAnimal();
console.log(animalFavorito); // Imprime "perro" (la global no fue modificada)

// Extra: var vs let dentro de un bloque
// var tiene scope de función (o global), no de bloque: "se escapa" del if.
// let sí respeta el scope de bloque.
// var es la forma vieja de declarar variables (antes de 2015). Hoy se
// recomienda usar siempre const (o let si el valor va a cambiar) y evitar
// var justamente por este comportamiento, que genera errores difíciles
// de encontrar.
if (true) {
  var variableVar = "Soy var dentro del if";
  let variableLet = "Soy let dentro del if";
  console.log(variableVar, variableLet); // Ambas funcionan acá adentro
}
console.log(variableVar); // ⚠️ Funciona (peligroso): var se escapó del bloque
// console.log(variableLet); // ❌ ERROR: variableLet no está definido acá afuera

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
- Preferir const y let sobre var, y declarar cada variable en el scope más
  chico que se pueda.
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

¿Qué es un callback? Es una función que se le pasa como argumento a otra
función, para que esta la ejecute más tarde. Como las funciones son
valores, se pueden pasar igual que un número o un texto. Lo vamos a usar
mucho en las próximas clases, y ahí las funciones flecha cortas son muy
cómodas.

Resumen de las 3 formas:
- Tradicional (declarada): tiene nombre propio y tiene hoisting.
- Anónima (expresada): no tiene nombre propio, se guarda en una variable.
- Flecha: es una función anónima con sintaxis más corta.
Las tres pueden recibir parámetros y devolver valores con return.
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
/*
Casi cualquier programa sigue este esquema de 3 pasos:
1) Entrada: obtener los datos (acá, con prompt).
2) Procesamiento: hacer algo con esos datos (cálculos, decisiones con if).
3) Salida: mostrar el resultado (con console.log o alert).
La idea es que cada paso sea una función separada. Así cada una hace una
sola tarea, es más fácil de leer y, si algo falla, sabemos en qué parte
buscar. Al final, una función "principal" (iniciarActividad) las llama en
orden y va pasando el resultado de una como argumento de la siguiente.
*/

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
/*
setTimeout(funcion, milisegundos) es una función de JavaScript que espera
el tiempo indicado y DESPUÉS ejecuta la función que le pasamos (un
callback). Acá esperamos 100 ms: para ese momento, el for ya terminó.
- Con var hay UNA sola variable i para todo el ciclo. Cuando los
  setTimeout se ejecutan, i ya llegó a 3, y todos leen ese mismo valor.
- Con let, cada vuelta del ciclo tiene su PROPIA variable j, con el valor
  que tenía en esa vuelta (0, 1 y 2).
Por eso estos mensajes aparecen al final de la consola, después de todo
lo demás.
*/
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

