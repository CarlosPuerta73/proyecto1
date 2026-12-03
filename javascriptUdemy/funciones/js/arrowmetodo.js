//arrow method
const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];
const meses2 = ['Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];


const carrito = [
    { nombre: 'Monitor 20 Pulgadas', precio: 500 },
    { nombre: 'Tablet', precio: 300 },
    { nombre: 'Teclado', precio: 100 },
    { nombre: 'Celular', precio: 700 },
    { nombre: 'Audifonos', precio: 99 },
];

//comparar si un valor esta en un arreglo
let  buscar = "Enero"; 
meses.forEach(mes => {
    if (mes === buscar) {
        console.log(`${buscar} si existe`);
    }
});

//otra forma de hacerlo
const resultado = meses.includes(buscar); //retorna true o false sirve para arreglos de strings y numeros
if (resultado) {
    console.log(`${buscar} si existe`);
} else {
    console.log(`${buscar} no existe`);
}

let buscar2 = "Tablet";
const existe = carrito.some(producto => producto.nombre === buscar2); //retorna true o false sirve para arreglos de objetos
if (existe) {
    console.log(`${buscar2} si existe`);
} else {
    console.log(`${buscar2} no existe`);
}

buscar = "Febrero";

const existe2 = meses.some(mes => mes === buscar); //retorna true o false sirve para arreglos de strings y numeros
if (existe2) {
    console.log(`${buscar} si existe`);
} else {
    console.log(`${buscar} no existe`);
}

buscar = "Marzo";
//encontrar un elemento por el indice
const indice = meses.findIndex(mes => mes === buscar);
if (indice !== -1) {
    console.log(`El mes ${buscar} si existe y su indice es ${indice}`);
}

const indice2 = carrito.findIndex(producto => producto.nombre === buscar2);
if (indice2 !== -1) {
    console.log(`El producto ${buscar2} si existe y su indice es ${indice2}`);
} else {
    console.log(`El producto ${buscar2} no existe`);
}

let total = 0;
carrito.forEach(producto => total += producto.precio);
console.log(`El total es: ${total}`);

//reducir un arreglo a un solo valor el 0 es el valor inicial del total
const total2 = carrito.reduce((total, producto) => total + producto.precio, 0);
console.log(`El total es: ${total2}`);

let valor = 400;
//filtrar un arreglo crea un 
const resultado2 = carrito.filter(producto => producto.precio > valor);

console.table(resultado2);    
buscar = "audifonos";
valor = 100;
const resultado3 = carrito.filter(producto => producto.precio < valor && producto.nombre !== buscar); //retorna un arreglo con los elementos que cumplan la condicion

console.table(resultado3);

buscar = "Tablet";
//find() retorna el primer elemento que cumpla la condicion solo trae un elemento
const resultado4 = carrito.find(producto => producto.precio >    valor && producto.nombre === buscar); //retorna el primer elemento que cumpla la condicion
console.table(resultado4);

//every() retorna true o false si todos los elementos cumplen la condicion
valor = 500;
const resultado5 = carrito.every(producto => producto.precio > valor);
console.log(resultado5);

//some() retorna true o false si al menos un elemento cumple la condicion
valor = 600;
const resultado6 = carrito.some(producto => producto.precio > valor);
console.log(resultado6);   

//concat() une dos arreglos
const resultado7 = meses.concat(meses2);
console.log(resultado7);

//spread operator (...) une dos arreglos
const resultado8 = [...meses, ...meses2];
console.log(resultado8);


