function adicionarTarefa(){
    const input = document.getElementById("novaTarefa")
    const texto = input.value.trim()
    if(texto === "") return;

    const li = document.createElement("li");
    const p = document.createElement("p");
    p.textContent = texto
    p.className = "tarefa";
    li.appendChild(p)
    const btnRenove = document.createElement("button")
    btnRemove.textContent = "Remover";
    btnRenove.className = "remove";
    btnRenove.onclick = function () {
        li.remove()
    }

    li.appendChild(btnRenove)

    li.onclick = function (){
        li.classList.toggle("feito")

        document.getElementById("lista").appendChild(li);

        input.value = "";
    }
}