console.log("objetos en js this is objetos2.js");

const producto = {
    nombre: "Monitor 20 pulgadas",
    precio: 300,
    disponible: true,
    mostrarInfo: function() {
        console.log(`El producto ${this.nombre} tiene un precio de ${this.precio}`);
    }
}

producto.mostrarInfo(); // Llamada al método mostrarInfo del objeto producto


//object constructor
function Producto(nombre, precio) {
    this.nombre = nombre;   
    this.precio = precio;
    this.mostrarInfo = function() {
        console.log(`El producto ${this.nombre} tiene un precio de ${this.precio}`);
    }

}

const producto2 = new Producto("table samsung", 250);
console.log(producto2);
producto2.mostrarInfo(); // Llamada al método mostrarInfo del objeto producto2


const producto3 = {
    nombre: "Monitor 50 pulgadas",
    precio: 500,
    disponible: true,

}
//object keys, values, entries
console.log(Object.keys(producto3)); //devuelve un array con las propiedades del objeto
console.log(Object.values(producto3)); //devuelve un array con los valores de las propiedades del objeto    

console.log(Object.entries(producto3)); 


