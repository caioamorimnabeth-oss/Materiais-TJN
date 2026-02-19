const produtos = [
{ nome:"Capacete", preco:25 },
{ nome:"Luvas", preco:10 },
{ nome:"Botas", preco:40 },
{ nome:"Colete", preco:30 }
];

const lista = document.getElementById("lista-produtos");
const carrinho = document.getElementById("carrinho");
const totalSpan = document.getElementById("total");

let total = 0;

produtos.forEach((p,i)=>{
let div = document.createElement("div");
div.className="produto";

div.innerHTML = `
<div class="nome">${p.nome}</div>
<div class="preco">€${p.preco}</div>
<button onclick="addCarrinho(${i})">Adicionar</button>
`;

lista.appendChild(div);
});

function addCarrinho(i){
let item = document.createElement("li");
item.textContent = produtos[i].nome + " - €" + produtos[i].preco;
carrinho.appendChild(item);

total += produtos[i].preco;
totalSpan.textContent = total;
}

function finalizarCompra(){
if(total===0){
alert("Carrinho vazio");
return;
}

alert("Compra finalizada! Total €"+total);
carrinho.innerHTML="";
total=0;
totalSpan.textContent=0;
}
