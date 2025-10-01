//importação do express
const express = require('express')

//importação do cors
const cors = require('cors');

//criar aplicação
const app = express();

//permitir trabalhar com json
app.use(express.json());

//oermitir trabalhar com o cors
app.use(cors())

//porta onde api vai rodar
const PORT = 3001;


let usuarios = [
    {id: 1, nome: "ana", idade: 25},
    {id: 2, nome: "carlos", idade: 30},
    {id: 3, nome: "maria", idade: 22},
    {id: 4, nome: "marcos", idade: 18},
    {id: 5, nome: "marcos aurelio", idade: 99}
]

app.get('/',(require, response) =>{
    response.send("teste");
})

app.get('/usuarios', (req, res) =>(
    res.json(usuarios)
))

app.get('/usuarios/:id', (require, response) =>{
    const id = require.params.id
    const usuario =usuarios.find(u => u.id == id)

    if(usuario){
        res.json(usuario)
    }else{
        res.status(404).json({mensagem: "usuario não encontrado"})
    }
})

app.get('/usuarios/nome/:nome', (req,res)=> {
    const buscaNome = req.params.nome.toLowerCase()
    const resultados = usuarios.filter(u => u.nome.toLowerCase().includes(buscaNome))
    if(resultados.length > 0){
        res.json(resultados)
    }else{
        res.status(404).json({mensagem: "usuario não encontrado"})
    }

})

app.delete('/usuarios/:id', (req,res) =>{
    const id = req.params.id
    usuarios = usuarios.filter(u => u.id != id);

    res.json({mensagem: "usuario não encontrado"})
})

app.post('/usuario/', (req,res) => {
    const ultimoId =usuarios.reduce((max, usuario) => Math.max(max,usuario.id), 0)

    const novoUsuario = {
        id: ultimoId + 1,
        nome: req.body.nome,
        idade: req.body.idade
    };

    usuarios.push(novoUsuario)
    res.status(201).json(novoUsuario);
})
app.get('/usuario/idade/:idade', (req,res) => {
    const BuscarIdade = req.params.idade
    const resul = usuarios.filter(u => u.idade == BuscarIdade);
     if(resul.length > 0){
        res.json(resul)
    }else{
        res.status(404).json({mensagem: "usuario não encontrado"})
    }

})
app.put('/usuarios/:id', (req, res) =>{
    const id = req.params.idb   
    const nome = req.body.nome
    const idade = req.body.idade

    const usuario = usuarios.find(u => u.id == id)

    if(!usuario){
        return res.status(404).json({mensagem: "usuario não encontrado" })
    }

    usuario.nome = nome || usuario.nome
    usuario.idade = idade ||usuario.idade
    res.json(usuario)
})

//inicia o servidor
app.listen(PORT, () =>   (
    console.log(`servdor rodando na porta${PORT}`)
))
