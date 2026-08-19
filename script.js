const semaforoImg = document.getElementById('semaforo-img');

const fasesSemaforo = [
  { imagem: 'img/vermelho.png', tempo: 6000 },
  { imagem: 'img/verde.png', tempo: 6000 },
  { imagem: 'img/amarelo.png', tempo: 3000 }
];

let indiceAtual = 0;

function trocarSinal() {
  semaforoImg.src = fasesSemaforo[indiceAtual].imagem;

  const tempoAtual = fasesSemaforo[indiceAtual].tempo;
  indiceAtual = (indiceAtual + 1) % fasesSemaforo.length;

  setTimeout(trocarSinal, tempoAtual);
}

trocarSinal();

