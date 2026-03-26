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
    for(let i = 0; i < listaT.length; i++)

        const li = document.createElement("li")
        li.innerText = listaT[i];
}

