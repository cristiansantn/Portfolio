/* =========================================================
   Ampliação de print (lightbox)

   Único JavaScript do site. Melhora progressiva: o HTML já
   funciona sem ele — cada print é um <a> que abre o arquivo
   direto. Este script só intercepta o clique e mostra a
   imagem num <dialog>, que é o elemento nativo de modal do
   navegador: já vem com fundo, Esc pra fechar e foco preso
   dentro dele, sem eu ter que implementar nada disso.
   ========================================================= */
(function () {
  'use strict';

  var gatilhos = Array.prototype.slice.call(document.querySelectorAll('.ampliar'));
  var dialogo = document.querySelector('#ampliacao');

  // Sem gatilhos, sem dialog, ou navegador sem showModal:
  // não faz nada e os links seguem funcionando sozinhos.
  if (!gatilhos.length || !dialogo || typeof dialogo.showModal !== 'function') return;

  var imagem   = dialogo.querySelector('.ampliacao__img');
  var legenda  = dialogo.querySelector('.ampliacao__legenda');
  var contador = dialogo.querySelector('.ampliacao__contador');
  var navegacao = dialogo.querySelector('.ampliacao__navegacao');

  var atual = 0;
  var origem = null;   // guarda quem abriu, pra devolver o foco no fim

  function mostrar(indice) {
    // O resto da divisão mantém o índice dentro da lista: passar da
    // última volta pra primeira, e vice-versa.
    atual = (indice + gatilhos.length) % gatilhos.length;

    var gatilho = gatilhos[atual];
    var miniatura = gatilho.querySelector('img');
    var texto = miniatura ? miniatura.alt : '';

    imagem.src = gatilho.getAttribute('href');
    imagem.alt = texto;
    legenda.textContent = texto;
    contador.textContent = (atual + 1) + ' / ' + gatilhos.length;
  }

  function abrir(indice, quemAbriu) {
    origem = quemAbriu;
    mostrar(indice);
    dialogo.showModal();
    document.body.classList.add('sem-rolagem');
  }

  gatilhos.forEach(function (gatilho, indice) {
    gatilho.addEventListener('click', function (evento) {
      // Ctrl/Cmd/Shift + clique continua abrindo em aba nova, como
      // a pessoa espera de qualquer link.
      if (evento.metaKey || evento.ctrlKey || evento.shiftKey) return;
      evento.preventDefault();
      abrir(indice, gatilho);
    });
  });

  // Clique no fundo fecha. O alvo só é o próprio <dialog> quando o
  // clique cai fora da figura — dentro dela o alvo é a imagem.
  dialogo.addEventListener('click', function (evento) {
    if (evento.target === dialogo) dialogo.close();
  });

  dialogo.querySelector('.ampliacao__fechar')
         .addEventListener('click', function () { dialogo.close(); });

  dialogo.querySelector('.ampliacao__anterior')
         .addEventListener('click', function () { mostrar(atual - 1); });

  dialogo.querySelector('.ampliacao__proxima')
         .addEventListener('click', function () { mostrar(atual + 1); });

  dialogo.addEventListener('keydown', function (evento) {
    if (evento.key === 'ArrowLeft')  { evento.preventDefault(); mostrar(atual - 1); }
    if (evento.key === 'ArrowRight') { evento.preventDefault(); mostrar(atual + 1); }
  });

  // O evento 'close' cobre tudo: botão, clique no fundo e a tecla Esc
  // que o próprio navegador trata.
  dialogo.addEventListener('close', function () {
    document.body.classList.remove('sem-rolagem');
    if (origem) origem.focus();
  });

  // Com uma imagem só não há pra onde navegar.
  if (gatilhos.length < 2 && navegacao) navegacao.hidden = true;
})();
