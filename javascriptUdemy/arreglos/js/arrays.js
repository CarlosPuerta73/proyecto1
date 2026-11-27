//arrays en js
const numeros = [10, 20, 30, 40, 50];
console.log(numeros);
console.log(numeros[0]);

const meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo"];
console.log(meses);
console.log(meses[3]);  

//arrays con diferentes tipos de datos
const datos = [10, "Hola", true, null, undefined];
console.log(datos);
console.log(datos[1]);

const carrito = [
    { nombre: "Monitor 20 pulgadas", precio: 300 },
    { nombre: "Televisión 50 pulgadas", precio: 500 },
];  
console.log(carrito);
console.log(carrito[0]);    


const monitor = [
 {
    nombre: "Monitor 20 pulgadas",
    precio: 300,
    disponible: true
},
{
    nombre: "Televisión 50 pulgadamos",
    precio: 500,
    disponible: false
}
];  
console.log(monitor);
console.log(monitor [0]);    

const meses2 = new Array("Enero", "Febrero", "Marzo", "Abril", "Mayo");
console.log(meses2);
console.log(meses2[2]); 

console.table(meses2); //muestra los datos en forma de tabla
console.log(meses2.length); //muestra la cantidad de elementos en el array

meses2.push("Junio"); //agrega un elemento al final del array
console.table(meses2);


