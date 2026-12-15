const produto = { nome: "Camiseta", preco: 49.9, estoque: 4 };

function vender(produto, quantidade) {
    if (quantidade > produto.estoque) {
        return"não pode vender: estoque insuficiente";
    }

    produto.estoque = produto.estoque - quantidade;
    return `venda feita. Estoque restante: ${produto.estoque}`;
    }

console.log(vender(produto, 2 ));
console.log(produto.estoque);

console.log(vender(produto, 5 ));
console.log(vender(produto, 1 ));

const dobro = (numero) => numero * 2;

console.log(dobro(21));