const carrito = [
    {
        nombre: "celular samsung 2026",
        precio: 500
    },
    {
        nombre: "tablet samsung 2026",
        precio: 300
    },
    {
        nombre: "televisor samsung 2026",
        precio: 800
    },
    {
        nombre: "radio samsung 2026",
        precio: 200
    }
];  

console.log("iterando con for i=0; i<carrito.length; i++"); 
for (let i = 0; i < carrito.length; i++) {
    console.log(`${carrito[i].nombre} - ${carrito[i].precio}`); 
   
}

console.log("iterando con foreach");
carrito.forEach((producto) => {
    console.log(`${producto.nombre} - ${producto.precio}`);
});

console.log("iterando con map");
const productos2 = carrito.map((producto) => {
    return `${producto.nombre} - ${producto.precio}`;
});
console.table(productos2);

