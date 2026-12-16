(function () {
  function iniciarBusca() {
    const campo = document.getElementById("busca-produto");
    const botaoLimpar = document.getElementById("btn-limpar-busca");

    if (!campo) return;

    campo.addEventListener("input", function () {
      window.Catalogo.atualizarCatalogo();
    });

    campo.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        window.Catalogo.limparBusca();
      }
    });

    if (botaoLimpar) {
      botaoLimpar.addEventListener("click", function () {
        window.Catalogo.limparBusca();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", iniciarBusca);
})();
