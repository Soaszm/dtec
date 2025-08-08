/*
const pessoa = {
    nome: "Maria",
    sobrenome: "Xavier",
    idade: 50
}

//acessando atributo
console.log(pessoa.nome)
console.log(pessoa.sobrenome)
console.log(pessoa.idade)

function criarPessoas(nome, sobrenome, idade){
    return{
        nome,
        sobrenome,
        idade
    };
}

const pessoa2 = criarPessoas("maria", "silva", 25)
const pessoa3 = criarPessoas("joão" ,"roberto" , 20)

console.log(pessoa2.nome)
console.log(pessoa3.idade)
*/

function criarCachorro(nome,idade){
    return{
        nome,
        idade,

        aniveversario(){
            this.idade += 1
        }
    };
}

const cachorro1 = criarCachorro("cleiton", 50)
console.log(cachorro1.idade)
cachorro1.aniveversario()
console.log(cachorro1.idade)


