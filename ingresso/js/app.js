function comprar() {
    //pegar o valor da quantidade e tipo de ingresso
    let cadeira = document.getElementById("tipo-ingresso").value;
    let quantidade = parseInt(document.getElementById("qtd").value);
    
    // variaveis das quantidades disponiveis de ingressos
    let pista = parseInt(document.getElementById("qtd-pista").textContent);
    let superior = parseInt(document.getElementById("qtd-superior").textContent);
    let inferior = parseInt(document.getElementById("qtd-inferior").textContent);
    
    // Verificar se a quantidade de Ingressos é maior que 0
    if (quantidade <= 0 || isNaN(quantidade)) {
        alert("Quantidade inválida!");
        document.getElementById("qtd").value = '';
        return; // Sai da função se a quantidade for inválida
    }

    // Verificar se a quantidade de ingressos é maior que a disponivel
    
    if ( (cadeira === "pista" && quantidade > pista) ||
         (cadeira === "superior" && quantidade > superior) ||
         (cadeira === "inferior" && quantidade > inferior) ) {

        // Se for maior, exibir mensagem de erro
        alert("Quantidade de ingressos indisponível!");

        // Se for menor, exibir mensagem de sucesso e atualizar a quantidade de ingressos disponiveis
    } else {
        alert("Compra realizada com sucesso!");

        if (cadeira === "pista") {
            pista -= quantidade;
        } else if (cadeira === "superior") {
            superior -= quantidade;
        } else if (cadeira === "inferior") {
            inferior -= quantidade;
        }

        document.getElementById("qtd-pista").textContent = pista;
        document.getElementById("qtd-superior").textContent = superior;
        document.getElementById("qtd-inferior").textContent = inferior;

        document.getElementById("qtd").value = '';
    }
}