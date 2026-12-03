function sumar() {
   console.log(2+3);
}
sumar();

//expresion de funcion
var sumar2 = function() {
   console.log(5+5);
}
sumar2();

//alert("Hola mundo");

//a=prompt("Ingrese un numero");
//console.log(a); 

const  numero1 = 20;
const numero2 = "30";

//alert (`La suma de ${numero1} + ${numero2} es: ${numero1 + parseInt(numero2)}`);
//alert (numero1 + parseInt(numero2)); 

console.log(`La suma de ${numero1} + ${numero2} es: ${numero1 + parseInt(numero2)}`); //funcion de template string
console.log(numero1.toString() + numero2); //metodo toString() para convertir un numero a string

function saludar(nombre, apellido) {
   console.log(`Hola ${nombre} ${apellido}`);

}
saludar("Juan", "Perez");

function saludar2(nombre="Desconocido", apellido="") { //valores por defecto
   console.log(`Hola ${nombre} ${apellido}`);
   
}
saludar2();
saludar2("Maria", "Gonzalez");