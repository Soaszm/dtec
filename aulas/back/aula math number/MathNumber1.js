let num = 9.4

//arredondamento para baixo
let resultado = Math.floor(num)
console.log(resultado)

//arredondamento para cima
resultado = Math.ceil(num)
console.log(resultado)

//arredondamento padrão
resultado = Math.round(num)
console.log(resultado)

//encontrar o maior valor
let maior = Math.max(1,5,300,-8)
console.log(maior)

//encontrar o menor valor
let menor = Math.min(1,5,300,-8)
console.log(menor)

//gerar numero aleatorio
let aleatorio = Math.random();
console.log(aleatorio)

//gerar um numero aleatorio em um intervalo
let numeroMinimo = 2;
let numeroMaximo = 8;

let numeroAleatorio = Math.random() * (numeroMaximo - numeroMinimo) + numeroMinimo;
console.log(numeroAleatorio)

