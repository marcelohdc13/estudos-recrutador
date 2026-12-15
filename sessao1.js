const nome = "Marcelo";
let estoque = 4 ;

console.log(`Oi, ${nome}. Estoque: ${estoque}`);

if (estoque > 0) {
    console.log("disponivel");
} else { 
    console.log("sem estoque");
}
    const quantidade = 2;

    if (quantidade > estoque) {
        console.log("não pode vender estoque insuficiente");
    } else {
        estoque = estoque - quantidade;
        console.log(`venda feita. Estoque restante: ${estoque}`);
    }
