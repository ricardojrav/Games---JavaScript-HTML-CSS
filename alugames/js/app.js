function jogoEscolhido (id) {
    let jogo = document.getElementById(`game-${id}`);
    let imagem = jogo.querySelector(`.dashboard__item__img`);
    let botao = jogo.querySelector('.dashboard__item__button');

    if  (imagem.classList.contains('dashboard__item__img--rented')) {
        let confirmacao = prompt('Confirme a Devolucao do jogo: Sim ou Nao');
        if (confirmacao === 'Sim' || confirmacao === 'sim' || confirmacao === 'SIM') {
            alert ('Jogo Devolvido com Sucesso');
            imagem.classList.remove('dashboard__item__img--rented');
            botao.classList.remove('dashboard__item__button--return');
            botao.textContent = 'Alugar';
        } else {
            alert('Devolucao Cancelada');
        }
    } else {
        let confirmacao2 = prompt('Confirme o Aluguel do jogo: Sim ou Nao');
        if (confirmacao2 === 'SIM' || confirmacao2 === 'sim' || confirmacao2 === 'Sim') {
            alert ('Jogo Alugado com Sucesso');
            imagem.classList.add('dashboard__item__img--rented');
            botao.classList.add('dashboard__item__button--return');
            botao.textContent = 'Devolver';
        } else {
            alert('Aluguel Cancelado');
        }
    }
}

function quantidades () {
    let jogos = document.querySelectorAll('.dashboard__item__img');
    let total = jogos.length;
    let JogosAlugados = document.querySelectorAll('.dashboard__item__img--rented').length;
    let jogosDisponiveis = total - JogosAlugados;

    console.log(`Total de jogos: ${total}`);
    console.log(`Jogos alugados: ${JogosAlugados}`);
    console.log(`Jogos disponíveis: ${jogosDisponiveis}`);
}

function Monopoly() {
    jogoEscolhido(1);
    quantidades ();
}

function TicketToRide() {
    jogoEscolhido(2);
    quantidades ();
}

function Takenoko() {
    jogoEscolhido(3);
    quantidades ();
}

