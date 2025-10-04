let indiceAtual = 0;
  const slides = document.getElementById('slides');
  const bolinhas = document.getElementById('bolinhas').children;

  function atualizarSlide() {
    slides.style.transform = `translateX(-${indiceAtual * 100}%)`;
    for (let i = 0; i < bolinhas.length; i++) {
      bolinhas[i].classList.remove('ativa');
    }
    bolinhas[indiceAtual].classList.add('ativa');
  }

  function mudarSlide(direcao) {
    indiceAtual += direcao;
    if (indiceAtual < 0) indiceAtual = 2;
    if (indiceAtual > 2) indiceAtual = 0;
    atualizarSlide();
  }

  function irParaSlide(indice) {
    indiceAtual = indice;
    atualizarSlide();
  }

  // Passar slides automaticamente a cada 5 segundos
  setInterval(() => {
    mudarSlide(1);
  }, 5000);