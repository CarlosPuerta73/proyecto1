console.log("objetos en js");

const producto = {
    nombre: "Monitor 20 pulgadas",
    precio: 300,
    disponible: true
}

console.log(producto);
console.log(producto.nombre);
console.log(producto.precio);   
console.log(producto.disponible);

console.log(producto["nombre"]); //otra forma de acceder a las propiedades del objeto

producto.imagen = "imagen.jpg"; //agregar una propiedad al objeto
console.log(producto);

delete producto.disponible; //eliminar una propiedad del objeto
console.log(producto);

//destructuring de objetos
const { nombre, precio } = producto;
console.log("const { nombre, precio } = producto; destructuring de objetos");
console.log(nombre);
console.log(precio);    

//objetos dentro de objetos
const producto2 = {
    nombre: "Monitor 24 pulgadas",
    precio: 500,
    disponible: true,
    especificaciones: {
        resolucion: "1920x1080",
        refreshRate: 60
    }
};

console.log(producto2);
console.log(producto2.especificaciones.resolucion);

//destructuring de objetos dentro de objetos
const { especificaciones } = producto2;
console.log("const { especificaciones } = producto2; destructuring de objetos dentro de objetos");
console.log(especificaciones.resolucion);
console.log(especificaciones.refreshRate);

const { resolucion, refreshRate } = producto2.especificaciones;
console.log("const { resolucion, refreshRate } = producto2.especificaciones; destructuring de objetos dentro de objetos");
console.log(resolucion);
console.log(refreshRate);


"use strict";
Object.freeze(producto2); //con esto no se puede modificar el objeto
console.log(producto2);
console.log("Object.freeze(producto2); //con esto no se puede modificar el objeto");
console.log(Object.isFrozen(producto2)); //true

Object.seal(producto2); //con esto no se puede agregar ni eliminar propiedades, pero si se pueden modificar las existentes
producto2.nombre = "Monitor 27 pulgadas"; //modificar una propiedad existente
console.log("Object.seal(producto2); //con esto no se puede agregar ni eliminar propiedades, pero si se pueden modificar las existentes");
console.log(Object.isSealed(producto2)); //true 
console.log(producto2);    
console.log("producto2.nombre = 'Monitor 27 pulgadas'; //modificar una propiedad existente");



const producto3 = {
    nombre: "Monitor 72 pulgadas",
    precio: 500,
    disponible: true,
    
};
const especificaciones3 = {
        resolucion: "1380x1080",
        refreshRate: 70
};

//assign() para unir objetos
const productot = Object.assign(producto3, especificaciones3);
console.log("const productot = Object.assign(producto3, especificaciones3); //assign() para unir objetos");
console.log(productot);

const productot2 = { ...producto3, ...especificaciones3 }; //otra forma de unir objetos
console.log("const productot2 = { ...producto3, ...especificaciones3  }; //otra forma de unir objetos");
console.log(productot2);



