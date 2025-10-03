const A = +prompt("Ingresa el primer numero: ")
const B = +prompt("Ingresa el Segundo numero: ")
const C = +prompt("Ingresa el Tercer numero: ")
console.log(A);
console.log(B);
console.log(C);

// Verificar si los tres son iguales
if (A === B && B === C) {
  console.log("Los tres números son iguales:", A, B, C);
} else {
  // Guardar en un array
  let numeros = [A, B, C];

  // Orden ascendente (menor a mayor)
  let ascendente = [...numeros].sort((a, b) => a - b);

  // Orden descendente (mayor a menor)
  let descendente = [...numeros].sort((a, b) => b - a);

  // Mostrar en consola
  console.log("De menor a mayor:", ascendente.join(", "));
  console.log("De mayor a menor:", descendente.join(", "));
}