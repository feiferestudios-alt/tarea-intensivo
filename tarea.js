const prompt = require("prompt-sync")();

function ejercicio1() {
    let num = Number(prompt("Ingrese un número: "));
    if (num > 0) {
        console.log("El número es positivo");
    } else if (num < 0) {
        console.log("El número es negativo");
    } else {
        console.log("Es cero");
    }
}

function ejercicio2() {
    let edad = Number(prompt("Ingrese su edad: "));
    if (edad >= 18) {
        console.log("Mayor de edad");
    } else {
        console.log("Menor de edad");
    }
}

function ejercicio3(){
    let num1 = Number(prompt('Ingrese el primer numero'));
    let num2 = Number(prompt('Ingrese el segundo numero'));
    if (num1 > num2){
        console.log('el primer numero es mayor');
    } else if (num2 > num1){
        console.log('el segundo numero es mayor');
    }else{
        console.log('Son iguales');
    }

}

function ejercicio4(){
    let num = Number(prompt('Ingrese un numero'));
    if(num%2 == 0){
        console.log('es par');
    } else {
        console.log('es impar');
    }

}

function ejercicio5(){
    let nota = Number(prompt('Ingrese la nota del 0-10'));
    if(nota >= 7){
        console.log('Aprobado');
    } else {
        console.log('Reprobado');
    }
}

function ejercicio6(){
    let ND = Number(prompt('Ingrese el numero del dia'));
    if (ND ==1){
        console.log('lunes');
    } else if(ND == 2){
        console.log('Martes');
    } else if(ND == 3){
        console.log('Miercoles');
    } else if (ND == 4){
        console.log('Jueves');
    } else if(ND == 5){
        console.log('Viernes');
    } else if(ND == 6){
        console.log('Sabado');
    } else if(ND == 7){
        console.log('Domingo');
    } else {
        console.log('Numero invalido');
    }
}

function ejercicio7(){
    let tempt= Number(prompt('Ingrese la temperatura del ambiente'));

    if(tempt < 15){
        console.log('hace frio');
    } else if (tempt <=25){
        console.log('esta templada la temperatura');
    } else {
        console.log('hace calor')
    }
}

function ejercicio8(){
    let contr= prompt('Ingrese la contraseña');

    if(contr == "1234"){
        console.log('contraseña correcta');
    } else {
        console.log('contraseña incorrecta')
    }
}

function ejercicio9(){
    let num1 = Number(prompt('Ingrese el primer número'));
    let num2 = Number(prompt('Ingrese el segundo número'));
    let num3 = Number(prompt('Ingrese el tercer número'));

    if (num1 > num2) {
        if (num1 > num3) {
            console.log(num1, 'es mayor');
        } else {
            console.log(num3, 'es mayor');
        }
    } else {
        if (num2 > num3) {
            console.log(num2, 'es mayor');
        } else {
            console.log(num3, 'es mayor');
        }
    }
}

function ejercicio10(){
    let salario = Number(prompt('ingrese el salario'));
    let bono = 0;

    if (salario > 500){
        bono = salario * 0.10
        console.log(bono)
    } else {
        console.log(bono)
    }
}

function ejercicio11(){
    let num = 1

    for(let i= num; i <= 10; i++){
        console.log(i)
    }
}

function ejercicio12(){
    let num = Number(prompt('ingrese un numero'));

    for (let i = 1; i <= 10; i++){
        console.log(num * i)
    }
}

function ejercicio13(){
    let N = Number(prompt("Ingrese un número N"));
  let suma = 0;

  for (let i = 1; i <= N; i++) {
    suma = suma + i;
  }

  console.log("La suma es:", suma);
}

function ejercicio14(){
    let limite = Number(prompt("Ingrese el límite"));
  let contador = 0;

  for (let i = 1; i <= limite; i++) {
    if (i % 2 === 0) {
      contador++;
    }
  }

  console.log("Cantidad de números pares:", contador);
}

function ejercicio15(){
    let suma = 0;
  let contador = 0;
  let nota = Number(prompt("Ingrese una nota (-1 para terminar)"));

  while (nota !== -1) {
    suma += nota;
    contador++;
    nota = Number(prompt("Ingrese una nota (-1 para terminar)"));
  }

  let promedio = suma / contador;
  console.log("Promedio:", promedio);
}

function ejercicio16(){
     let fin = Number(prompt("Ingrese el número para finalizar"));
  let bandera = true;

  while (bandera) {
    let numero = Number(prompt("Ingrese un número"));

    if (numero === fin) {
      bandera = false;
    }
  }
}

function ejercicio17(){
    let cantidad = Number(prompt("Ingrese la cantidad de números"));
  let arreglo = [];

  for (let i = 0; i < cantidad; i++) {
    arreglo[i] = Number(prompt("Ingrese un número"));
  }

  for (let i = 0; i < cantidad; i++) {
    console.log(arreglo[i]);
  }
}

function ejercicio18(){
     let cantidad = Number(prompt("Ingrese la cantidad de números"));
  let arreglo = [];

  for (let i = 0; i < cantidad; i++) {
    arreglo[i] = Number(prompt("Ingrese un número"));
  }

  let mayor = arreglo[0];

  for (let i = 1; i < cantidad; i++) {
    if (arreglo[i] > mayor) {
      mayor = arreglo[i];
    }
  }

  console.log("El mayor es:", mayor);
}

function ejercicio19(){
    let n = Number(prompt("Ingrese cuántos números"));
  let positivos = 0;
  let negativos = 0;

  for (let i = 1; i <= n; i++) {
    let num = Number(prompt("Ingrese un número"));

    if (num > 0) {
      positivos++;
    } else {
      negativos++;
    }
  }

  console.log("Positivos:", positivos);
  console.log("Negativos:", negativos);
}
function ejercicio20(){
    let opcion = Number(prompt(
    "Ingrese opción:\n1 Sumar\n2 Restar\n3 Salir"
  ));

  while (opcion !== 3) {
    console.log("Opción elegida:", opcion);

    opcion = Number(prompt(
      "Ingrese opción:\n1 Sumar\n2 Restar\n3 Salir"
    ));
  }

  console.log("Programa finalizado");
} 

function ejercicio21() {
  let num = Number(prompt("Ingrese un número"));
  let fact = 1;

  while (num > 0) {
    fact = fact * num;
    num--;
  }

  console.log("Factorial:", fact);
}

function ejercicio22() {
  let n = Number(prompt("Ingrese cuántos pares"));

  for (let i = 1; i <= n; i++) {
    console.log(i * 2);
  }
}

function ejercicio23() {
  let num = Number(prompt("Ingrese un número"));
  let guardado = num;
  let repetido = false;

  while (!repetido) {
    num = Number(prompt("Ingrese un número"));
    if (num === guardado) {
      repetido = true;
    }
  }
}

function ejercicio24() {
  let n = Number(prompt("Ingrese cantidad de personas"));

  for (let i = 1; i <= n; i++) {
    let edad = Number(prompt("Ingrese edad"));

    if (edad >= 18) {
      console.log("Mayor de edad");
    }
  }
}

function ejercicio25() {
  let n = Number(prompt("Ingrese cantidad de notas"));
  let suma = 0;

  for (let i = 1; i <= n; i++) {
    let nota = Number(prompt("Ingrese nota"));
    suma += nota;
  }

  let promedio = suma / n;
  console.log("Promedio:", promedio);
}

function ejercicio26() {
  let total = 0;
  let venta;

  do {
    venta = Number(prompt("Ingrese venta (0 para terminar)"));
    total += venta;
  } while (venta !== 0);

  console.log("Total:", total);
}

function ejercicio27() {
  let n = Number(prompt("Ingrese cantidad de productos"));
  let total = 0;

  for (let i = 1; i <= n; i++) {
    let precio = Number(prompt("Ingrese precio"));
    total += precio;
  }

  console.log("Total a pagar:", total);
}

function ejercicio28() {
  let palabra = prompt("Ingrese una palabra");
  let contador = 0;

  for (let i = 0; i < palabra.length; i++) {
    let letra = palabra[i].toLowerCase();

    if (
      letra === "a" ||
      letra === "e" ||
      letra === "i" ||
      letra === "o" ||
      letra === "u"
    ) {
      contador++;
    }
  }

  console.log("Cantidad de vocales:", contador);
}

function ejercicio29() {
  let n = Number(prompt("Ingrese cantidad de estudiantes"));

  for (let i = 1; i <= n; i++) {
    let nota = Number(prompt("Ingrese nota"));

    if (nota >= 7) {
      console.log("Aprobado");
    }
  }
}


function ejercicio30() {
  let intentos = 0;

  while (intentos < 3) {
    let clave = prompt("Ingrese clave");

    if (clave === "1234") {
      console.log("Acceso correcto");
      return;
    } else {
      intentos++;
    }
  }

  console.log("Acceso denegado");
}

console.log("===== MENÚ DE EJERCICIOS =====");
for (let i = 1; i <= 30; i++) {
  console.log(i + ". Ejercicio " + i);
}

let opcion = Number(prompt("Seleccione un ejercicio: "));

// LLAMADA A FUNCIONES
switch (opcion) {
  case 1: ejercicio1(); break;
  case 2: ejercicio2(); break;
  case 3: ejercicio3(); break;
  case 4: ejercicio4(); break;
  case 5: ejercicio5(); break;
  case 6: ejercicio6(); break;
  case 7: ejercicio7(); break;
  case 8: ejercicio8(); break;
  case 9: ejercicio9(); break;
  case 10: ejercicio10(); break;
  case 11: ejercicio11(); break;
  case 12: ejercicio12(); break;
  case 13: ejercicio13(); break;
  case 14: ejercicio14(); break;
  case 15: ejercicio15(); break;
  case 16: ejercicio16(); break;
  case 17: ejercicio17(); break;
  case 18: ejercicio18(); break;
  case 19: ejercicio19(); break;
  case 20: ejercicio20(); break;
  case 21: ejercicio21(); break;
  case 22: ejercicio22(); break;
  case 23: ejercicio23(); break;
  case 24: ejercicio24(); break;
  case 25: ejercicio25(); break;
  case 26: ejercicio26(); break;
  case 27: ejercicio27(); break;
  case 28: ejercicio28(); break;
  case 29: ejercicio29(); break;
  case 30: ejercicio30(); break;
  default:
    console.log("Opción no válida");
}
