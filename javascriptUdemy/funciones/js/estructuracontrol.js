//== igual de comparar no estricto
//=== igual de comparar estricto    
//!= diferente de comparar no estricto
//!== diferente de comparar estricto
//> mayor que
//< menor que
//>= mayor o igual que
//<= menor o igual que

//operadores logicos
//&& and
//|| or
//! not

//operadores de asignacion
//= asignacion
//+= suma y asigna

//-= resta y asigna
//*= multiplica y asigna
// /= divide y asigna
// %= modulo y asigna
a = 5;
b = 3;
if (a > b) {
    console.log(`$${a} es mayor que ${b}`);
}
else if (a < b) {
    console.log(`$${a} es menor que ${b}`);
}
else {
    console.log(`$${a} es igual a ${b}`); 
}   

//condicional switch
const metodoPago = 'efectivo';
switch(metodoPago) {
    case 'efectivo':
        console.log(`Pagaste con ${metodoPago}`);
        break;
    case 'tarjeta':
        console.log(`Pagaste con ${metodoPago}`);
        break;
    default:
        console.log('Método de pago no válido');
}

//condicional switch con operador logico
const metodoPago2 = 'efectivo';
switch(metodoPago2) {
    case 'efectivo':
    case 'cheque':
        console.log(`Pagaste con ${metodoPago2}`);
        break;
    case 'tarjeta':
        console.log(`Pagaste con ${metodoPago2}`);
        break;
    default:
        console.log('Método de pago no válido');
}


//operador ternario
const saldo = 1000;
const efectivo = 500;
const resultado = efectivo <= saldo ? "Puedes pagar" : "No puedes pagar";

console.log(resultado);

//iteradores de incremento y decremento
let i = 0;
i++; // incremento
i--; // decremento  

// modulo de un numero
const modulo = 10 % 3;
console.log(`El modulo de 10 % 3 es: ${modulo}`);

//for loop continue y break
for (let j = 0; j < 10; j++) {
    if (j === 5) {
        continue; // salta la iteración cuando j es 5
    }
    if (j === 8) {
        break; // termina el bucle cuando j es 8
    }
    console.log(j);
    
}
//fizz buzz
for (let k = 1; k <= 100; k++) {
    if (k % 3 === 0 && k % 5 === 0) {
        console.log(`El valor de k es: ${k} - FizzBuzz`);
    //    window.print(`El valor de k es: ${k} - FizzBuzz`);
    }
    else if (k % 3 === 0) {
        console.log(`El valor de k es: ${k} - Fizz`);
        //   window.print(`El valor de k es: ${k} - Fizz`);
    }
    else if (k % 5 === 0) {
        console.log(`El valor de k es: ${k} - Buzz`);
        //   window.print(`El valor de k es: ${k} - Buzz`);
    }
};

const pendientes = ['Tarea', 'Comer', 'Proyecto', 'Estudiar JavaScript'];
for (let pendiente of pendientes) {
    console.log(pendiente);
};

for (let pendiente2 of pendientes) {
    console.log(pendiente2);
};

pendientes.forEach((pendiente3, index) => {
    console.log(`${index} - ${pendiente3}`);
});

pendientes.map((pendiente4, index) => {
    console.log(`${index} - ${pendiente4}`);
});


//for in loop
const automovil = {
    modelo: 'Camaro',
    motor: 6.0,
    anio: 2020,
    marca: 'Chevrolet'
};
for (let propiedad in automovil) {
    console.log(`${propiedad}: ${automovil[propiedad]}`);
} 
//for llave valor
for (let [llave, valor] of Object.entries(automovil)) {
    console.log(`${llave}: ${valor}`);
}



