function exibirTexto (tag, texto) {
    let campo = document.getElementById(tag);
    campo.innerHTML = texto;
}

function sortear() {
    let quantidadeDeNumeros = parseInt(document.getElementById('quantidade').value);
    let primeiroNumero = parseInt(document.getElementById('de').value);
    let ultimoNumero = parseInt(document.getElementById('ate').value);
    let numerosSorteados = [];
    let i = 0
    if (primeiroNumero <= ultimoNumero && quantidadeDeNumeros <= (ultimoNumero - primeiroNumero + 1) && quantidadeDeNumeros > 0) {
        while (i < quantidadeDeNumeros) {
            let numero = Math.floor(Math.random() * (ultimoNumero - primeiroNumero + 1)) + primeiroNumero;
                if (!numerosSorteados.includes(numero)) {
                numerosSorteados.push(numero);
                i++;
                } 
            }
        exibirTexto ('resultado', `<label class="texto__paragrafo">Números sorteados:  ${numerosSorteados}</label>`);
        document.getElementById("btn-reiniciar").className = "container__botao";
    } else {
        exibirTexto ('resultado', `<label class="texto__paragrafo">Intervalo ou quantidade inválidos.</label>`);
    }
    }

  function reiniciar() {
    exibirTexto ('resultado', `<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>`);
        document.getElementById("btn-reiniciar").className = "container__botao-desabilitado";
    numerosSorteados = [];
    document.getElementById(`quantidade`).value = "";
    document.getElementById(`de`).value = "";
    document.getElementById(`ate`).value = "";
    
  }