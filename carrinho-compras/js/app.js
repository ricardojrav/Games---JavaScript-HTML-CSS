function adicionar() {
    let produto = document.getElementById("produto").value;
    let preco = document.getElementById("produto").value;
    let quantidade = document.getElementById("quantidade").value;
    let valorTotal = parseInt(document.getElementById("valor-total").innerText.replace("R$", "").replace(",00","")) || 0;
    let produtoEscolhido;
    let precoEscolhido;

    if (produto === "Fone de ouvido - R$100") {
        produtoEscolhido = "Fone de ouvido";
        precoEscolhido = 100;
    } else if (produto === "Celular - R$1400") {
        produtoEscolhido = "Celular";
        precoEscolhido = 1400;
    } else if (produto === "Oculus VR - R$5000") {
        produtoEscolhido = "Oculus VR";
        precoEscolhido = 5000;
    }

    if (quantidade > 0) {
        document.getElementById("lista-produtos").innerHTML += `<section class="carrinho__produtos__produto"><span class="texto-azul"> ${quantidade}x </span> ${produtoEscolhido}<span class="texto-azul"> R$${precoEscolhido}</span></section>`;
        valorTotal += precoEscolhido * parseInt(quantidade);
        document.getElementById("valor-total").innerHTML = `R$${valorTotal},00`;
        console.log(produtoEscolhido, precoEscolhido, quantidade);
    } else {
        alert("Quantidade inválida");
    }
}

function limpar() {
    document.getElementById("lista-produtos").innerHTML = "";
    document.getElementById("valor-total").innerHTML = "R$0,00";
    console.log("Carrinho limpo");
}

