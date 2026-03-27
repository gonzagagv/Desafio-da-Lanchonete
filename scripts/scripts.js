const inputP = document.getElementById("inputPedido");
const botaoAdd = document.getElementById("btnAdicionar");
const listaP = document.getElementById("listaPedidos");
const botaoAtender = document.getElementById("btnAtender");
const pedidoAtual = document.getElementById("pedidoAtual");


let listaT = [];

function salvarPedido() {
    localStorage.setItem("Pedidos", JSON.stringify(listaT));
}

function mostrarPedidos() {
    listaP.innerHTML = "";
    for(let i = 0; i < listaT.length; i++) {

        const li = document.createElement("li");
        li.innerText = listaT[i].texto;
        console.log(listaT[i])

     const botaoRemover = document.createElement("button");
        botaoRemover.innerText = "❌";
        botaoRemover.className = "botao-remover";

        botaoRemover.addEventListener("click", () => {
            removerTarefas(i);
        })

        li.appendChild(botaoRemover); 
        listaP.appendChild(li);


        if(listaT.concluido) {
            li.style.textDecoration = "line-through"
        }


        li.addEventListener("click", () => {
            li.style.textDecoration = "line-through"
        })

        
    }
}

function removerTarefas(posicaoPedido) {
    
    listaT.splice(posicaoPedido, 1);

    salvarPedido();

    mostrarPedidos();

}

function adicionarPedidos() {
    const pedido = inputP.value;
    console.log(typeof pedido)

    if(pedido === "") {
        alert("Digite um pedido!")
        return;
    }

    listaT.push({
        texto: pedido,
        concluido: false
    });
    inputP.value = "";

    salvarPedido();
    mostrarPedidos();

    pedidoAtual.innerText = "Nenhum pedido sendo atendido";
    inputP.value = "";
}

function carregarPedidos() {
    const pedidosSalvos = localStorage.getItem("pedidos")

    if(pedidosSalvos) {
        listaT = JSON.parse(pedidosSalvos);
        mostrarPedidos();
    }
}

botaoAdd.addEventListener("click", adicionarPedidos)
    carregarPedidos();

    // atender pedido 
botaoAtender.addEventListener("click", () => {

    // encontrar o primeiro elemento nao concluido
    const proximo = listaT.find(listaT => listaT.concluido == false);

    // se não existir nada dentro do proximo 
    if(!proximo) {
        pedidoAtual.innerText = "Todos os pedidos foram cocluidos";
        return;
    }

    //marcar como concluido
    proximo.concluido = true;

    pedidoAtual.innerText = "Atendido: "+ proximo.texto;
 

 
salvarPedido();
mostrarPedidos(); 

})

    

