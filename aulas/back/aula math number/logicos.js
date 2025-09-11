//operadores AND(&&)
//para gerar true yodas as condições tem que ser verdadeiras (true)

/*const temDinheiro = true;
const estaSol = false;
const tenhoTempo = true;

const vouSair = temDinheiro && estaSol && tenhoTempo;
console.log(vouSair)*/

//OPERADORES OR(||)
//se pelo menos uma das condições forem verdadera retorna verdadeiro(true) 

/*const temDinheiro = true;
const estaSol = false;
const tenhoTempo = true;

const vouSair = temDinheiro || estaSol;
console.log(vouSair)*/

//OPERADORES NOT(!)
/*const estaChovendo = true;
console.log(!estaChovendo);*/

//DUPLA NEGAÇÃO (!!)
/*console.log(!!123)
console.log(!!"texto")
console.log(!!"")
console.log(!!0)
*/

//EXEMPLO DE USO DUPLA NEGAÇÃO(!!)

const email = "ebaaa"
if(!!email){
    console.log("Email preenchido")
} else{
    console.log("campo de email vazio")
}