const produto = {
    nome: "Camiseta", 
    preco: 49.9,
    estoque: 4,
};

console.log(produto.nome);
console.log(produto.estoque);

const produtos = [
    {nome: "Camiseta", preco: 49.9, estoque: 4},
    {nome: "Calca", preco: 119.9, estoque: 2},
    {nome: "Tenis", preco: 299.9, estoque: 0},
];

console.log(produtos[0].nome);
console.log(produtos.length);

for (const p of produtos) {
    console.log(`${p.nome} - estoque: ${p.estoque}`);
}

produtos.push({ nome: "Bone", preco: 39.9, estoque:10});

console.log(produtos.length);
console.log(produtos[3].nome);