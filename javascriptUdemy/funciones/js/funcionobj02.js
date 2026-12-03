let id = 0;
const reproductor = {
    reproducir: function(id) {
        console.log(`Reproduciendo canción con el id ${id}`);
    },
    pausar: function() {
        console.log('Pausando...');
    },
    borrar: function(id) {
        console.log(`Borrando canción con el id ${id}`);
    },
    crearPlaylist: function(nombre) {
        console.log(`Creando la playlist: ${nombre}`);
    }

};

console.log(reproductor.reproducir(30));
console.log(reproductor.pausar());

//reproductor.borrar = function(id) {//creando el método borrar 
    //console.log(`Borrando canción con el id ${id}`);
//}
reproductor.borrar(20);
reproductor.borrar(50);
reproductor.crearPlaylist('Heavy Metal');


//arrow function
const reproductor2 = {
    cancion: '',
    reproducir: (id) => console.log(`Reproduciendo canción con el id ${id}`),
    pausar: () => console.log('Pausando...'),
    borrar: (id) => console.log(`Borrando canción con el id ${id}`),
    crearPlaylist: (nombre) => console.log(`Creando la playlist: ${nombre}`),
    set nuevaCancion(cancion) {
        this.cancion = cancion;
        console.log(`Agregando la canción: ${cancion}`);
    },
    get obtenerCancion() {
        console.log(`La canción actual es: ${this.cancion}`);
    }   
};

reproductor2.cancion = 'Enter Sandman';
console.log('añadiendo cancion al objeto reproductor2:', reproductor2.cancion);

reproductor2.nuevaCancion = 'ricardo arjona';
reproductor2.nuevaCancion = 'Master of Puppets';
reproductor2.obtenerCancion;

console.log(reproductor2.obtenerCancion);

const carrito =[ 
    {
        nombre: 'Producto 1',
        precio: 20
    },
    {
        nombre: 'Producto 2',
        precio: 30
    },
    {
        nombre: 'Producto 3',
        precio: 40
    },
    {
        nombre: 'Producto 4',
        precio: 50
    }
];

const nuevocarrito = carrito.map(producto => `Producto: ${producto.nombre}, Precio: ${producto.precio * 1.21}` );

console.log("nuevocarrito");
console.table   (nuevocarrito);
//-------------
const nuevocarrito2 = carrito.forEach(producto => {console.log(`Producto: ${producto.nombre}, Precio: ${producto.precio * 1.21}`)
});
console.log("nuevocarrito2");
console.table   (nuevocarrito2);


// const carrito = {
//     agregarProducto: (producto) => console.log(`Agregando el producto: ${producto}`),
//     eliminarProducto: (producto) => console.log(`Eliminando el producto: ${producto}`),
//     mostrarCarrito: () => console.log('Mostrando los productos del carrito')
// };


