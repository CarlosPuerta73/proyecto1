const carrito = [];

const producto = {
    nombre: "Monitor 20 pulgadas",
    precio: 300,
    disponible: true
}

const producto2 = {
    nombre: "Televisión 50 pulgadas",
    precio: 500,
    disponible: true
}
const producto3 = {
    nombre: "celular samsung galaxy s26",
    precio: 1100,
    disponible: true,
    cantidad: 10

}

carrito.push(producto);
carrito.push(producto2);
carrito.push(producto3);
console.log("carrito de compras");
console.table(carrito); //muestra los datos en forma de tabla

//object keys, values, entries
console.log(Object.keys(producto3)); //devuelve un array con las propiedades del objeto
console.log(Object.values(producto3)); //devuelve un array con los valores de las propiedades del objeto    

console.log(Object.entries(producto3)); 

const producto4 = {
    nombre: "celular nokia 2026",
    precio: 1500,
    disponible: true,
    cantidad: 10
}

carrito.unshift(producto4); //agrega un elemento al inicio del array
console.log("carrito de compras");
console.table(carrito); //muestra los datos en forma de tabla   

//forma declarativa de agregar un elemento al array
const producto5 = {
    nombre: "celular motorola 2026", 
    precio: 1200,
    disponible: true,
    cantidad: 10
}

carrito2 = [...carrito, producto5]; //agrega un elemento al final del array
console.log("carrito de compras");
console.table(carrito2 ); //muestra los datos en forma de tabla   

//FORMA DECLARATIVA

let resultado = carrito.map(producto => {
    return `${producto.nombre} - ${producto.precio}`;
});
console.log(resultado);

let resultado2;
resultado2 = [...carrito, producto4, producto2]; //agrega un elemento al final del array
console.log("carrito de compras resultado2");
console.table(resultado2); //muestra los datos en forma de tabla

//eliminar un elemento del array
carrito2.pop(); //elimina el ultimo elemento del array
console.log("carrito de compras eliminar el ultimo elemento del array");
console.table(carrito2); //muestra los datos en forma de tabla

//eliminar al comienzo del array
carrito2.shift();
console.log("eliminar al comienzo del array");
console.table(carrito2); //muestra los datos en forma de tabla

//eliminar un elemento en especifico del array
carrito2.splice(1, 1);
console.log("carrito de compras eliminar un elemento en especifico del array con splice(1, 1)");
console.table(carrito2); //muestra los datos en forma de tabla  






