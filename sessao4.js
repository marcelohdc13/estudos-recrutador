function buscarProduto() {
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            reject(new Error("banco fora do ar"));
        }, 1000);
    });
}

async function main() {
    try{
    console.log("buscando...");
    const produto = await buscarProduto();
    console.log(`achou: ${produto.nome}, estoque ${produto.estoque}`);
} catch (erro) {
    console.log(`deu erro: ${erro.message}`);
}
}

main();