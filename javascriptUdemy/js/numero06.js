const numero1 = "10";
const numero2 = "20.2";
const numero3 = "Uno";
const numero4 = 20;

console.log(typeof numero1); // Muestra el tipo de dato
console.log(parseInt(numero1)); // Convierte a número entero
console.log(Number(numero1)); // Convierte a número
console.log(parseFloat(numero2)); // Convierte a número decimal
console.log(numero2); // Muestra el valor de numero2
console.log(typeof numero2); // Muestra el tipo de dato
console.log(Number(numero2)); 
console.log(Number.isInteger(Number(numero3))); // Muestra NaN (Not a Number) porque no se puede convertir a número

console.log(Number.isInteger(Number(numero4))); // Muestra NaN (Not a Number) porque no se puede convertir a número