const { response } = require("express");

const API_URL = "http://localhost:3001/usuarios";


//Seleção de Elementos HTML INICIAL
const userCardsContainer = document.getElementById('user-cards-container');
const addUserForm = document.getElementById('addUserForm');
const btnListUsers = document.getElementById('btnListUsers');

//Seleção de Elementos do MODAL
const editModal = document.getElementById('editModal');
const editUserForm =document.getElementById('editUserForm');
const btnCancelEdit = document.getElementById('btnCancelEdit');
const editInput = document.getElementById('editInput')
const editName = document.getElementById('editName')
const editAge = document.getElementById('editAge')

//CRIAÇÃO DE FUNÇÕES
function fetchAndRenderUsers(){
    //Faz uma requisição GET para URL
    fetch(API_URL)
    .then(response => response.json())
    .then(users => renderUsers(users))
    .catch(error => {
        console.error("Erro ao buscar usuários", error);
        userCardsContainer.innerHTML = `<p>Erro ao carregar usuários</p>`
    })
}

//Função para adicionar um novo usuário
function addUser(userData){
    fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
    })
    .then(response => response.json())
    .then(() => {
        addUserForm.requestFullscreen();
        fetchAndRenderUsers();
    })
    .catch(error => console.error("Erro ao buscar usuários", error));
}

//FUNÇÃO PARA EDITAR USUARIO EXISTENTE
function editUser(userId){
    fetch(`${API_URL}/${userId}`, {
        method: 'PUT',
        headers: {
             'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
    })
    .then(response => response.json())
    .then(() => {
        editModal.style.display = "none";
        fetchAndRenderUsers();
    })
    .catch(error => console.error("Erro ao buscar usuários", error));
}

function deleteUser(userId){
    fetch(`${API_URL}/${userId}`,{
        method: 'DELETE'
    })
    .then(response => response.json())
    .then(() =>{
        fetchAndRenderUsers()
    })
    .catch(error => console.error("Erro ao excluir  usuários", error));
}

function renderUsers(users){
     userCardsContainer.innerHTML = "";

     if(users.length === 0){
        userCardsContainer.innerHTML = `<p>Nenhum usuário cadastrado</p>`
        return;
     }

     users.forEach(user => {
        const userCard = document.createElement('div');
        userCard.className = `user-card`

        userCard.innerHTML = `
            <div class="user-info">
                <p><strong>ID:</strong${user.id}</p
                <p><strong>Nome:</strong${user.nome}</p
                <p><strong>Idade:</strong${user.idade}</p
            </div>
            <div class="card-buttons">
                <button class="btn-edit">Editar</button>
                <button class="btn-delete">Excluir</button>
            </div>     
        `;

        const editBtn = userCard.querySelector('.btn-edit');
        const deletetBtn = userCard.querySelector('.btn-delete');

        editBtn.addEventListener('click', () =>{
            editIdInput.value = user.id;
            editNameInput.value = user.nome;
            editAgeInput.value = user.idade;
            editModal.style.display = 'flex';
        })

     })

}