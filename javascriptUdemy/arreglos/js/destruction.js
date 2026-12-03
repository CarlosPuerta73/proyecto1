console.log("destructuring");

const producto = {
    nombre: "Monitor 20 pulgadas",
    precio: 300,
    disponible: true
}

const { nombre, precio, } = producto;
console.log("destructuring con objeto ");
console.log(nombre, precio); 

//destructuring con arreglos
const numeros = [10, 20, 30, 40, 50];
console.log("destructuring con numeros"); 

const [primero, segundo, tercero] = numeros;
console.log(numeros);

console.log("destructuring con arreglo ");

console.log(primero, segundo, tercero); 

//otra forma de destructuring con arreglos
const [primero2, , tercero2] = numeros;
console.log("destructuring con arreglo otra forma");
console.log(primero2, tercero2);


const [primero3, segundo3, ...resto2] = numeros;
console.log("destructuring con arreglo y resto");
console.log(primero3, segundo3, resto2);

