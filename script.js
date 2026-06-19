const cover = 'https://http2.mlstatic.com/D_NQ_NP_809396-MLB111290592247_052026-O.webp';
const stickers = [
    'https://i.pinimg.com/1200x/a8/2b/df/a82bdf2a9e656828a5bece48ed56da68.jpg',
    'https://i.pinimg.com/736x/a7/31/4d/a7314d54a3880a8821ba3c9bd0f73099.jpg',
    'https://i.pinimg.com/1200x/b7/55/5e/b7555ef0d923ba355ac905d6c9158622.jpg',
    'https://i.pinimg.com/736x/7d/af/e6/7dafe6579298acde506b2b99876b7c8b.jpg',
    'https://i.pinimg.com/736x/0f/5a/5a/0f5a5a05a5f82c24ae1c1b9790e45841.jpg',
    'https://i.pinimg.com/736x/69/44/86/694486a148070112c5c48ce7ad6a0409.jpg',
    'https://i.pinimg.com/736x/dc/ff/bf/dcffbf56a88a4a0f570fe494b2c44ed2.jpg',
];

const board = document.getElementById("board");
const movesText = document.getElementById("moves");
const pairsText = document.getElementById("pairs");
const winText = document.getElementById("winMessage");

let openCards = [];
let pairsFound = 0;
let moves = 0;

let blocked = false;

// Embaralha o jogo
function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// Inicia ou reinicia o jogo
function startGame() {
    board.innerHTML = '';
    let duplicateStickers = [...stickers, ...stickers];
    let shuffledStickers = shuffle(duplicateStickers);

    shuffledStickers.forEach((urlImagem) => {
        let carta = document.createElement('div');
        carta.classList.add('carta');
        carta.dataset.foto = urlImagem;

        let imgVerso = document.createElement('img');
        imgVerso.src = cover;
        imgVerso.classList.add('img-verso');

        let imgFrente = document.createElement('img');
        imgFrente.src = urlImagem;
        imgFrente.classList.add('img-frente');

        carta.appendChild(imgVerso);
        carta.appendChild(imgFrente);

        carta.onclick = function() {
            flipCard(carta);
        };

        board.appendChild(carta);
    });
}

// Vira uma carta 
function flipCard(card) {
    if (blocked) return;
    if (card.classList.contains('virada')) return;

    card.classList.add('virada');
    openCards.push(card);

    if (openCards.length === 2) {
        moves++;
        movesText.textContent = moves;
        checkPair();
    }
}

// Verifica se encontrou um par
function checkPair() {
    let carta1 = openCards[0];
    let carta2 = openCards[1];

    if (carta1.dataset.foto === carta2.dataset.foto) {
        pairsFound++;
        pairsText.textContent = pairsFound + '/7';
        openCards = [];
    } else {
        blocked = true;
        setTimeout(() => {
            carta1.classList.remove('virada');
            carta2.classList.remove('virada');
            openCards = [];
            blocked = false;
        }, 1000);
    }
}


function reiniciarJogo() {
    openCards = [];
    moves = 0;
    pairsFound = 0;
    blocked = false;
    movesText.textContent = '0';
    pairsText.textContent = '0/7';
    startGame();
}
