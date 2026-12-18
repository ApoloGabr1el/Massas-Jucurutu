(function () {
  const CATEGORIAS = {
    tradicionais: "Biscoitos Tradicionais",
    especiais: "Biscoitos Especiais"
  };

  function criarCardProduto(produto) {
    const card = document.createElement("article");
    card.className = "produtos_item";
    card.dataset.id = produto.id;
    card.dataset.categoria = produto.categoria;




    const img = document.createElement("img");
    img.className = "item_img";
    img.src = produto.imagem;
    img.alt = "Biscoito " + produto.nome;

    const titulo = document.createElement("h4");
    titulo.textContent = produto.nome;

    const botao = document.createElement("button");
    botao.className = "btn-saiba";
    botao.type = "button";
    botao.textContent = "Saiba mais →";
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-controls", "detalhes-" + produto.id);

    const detalhes = document.createElement("div");
    detalhes.className = "produto-detalhes";
    detalhes.id = "detalhes-" + produto.id;
    detalhes.hidden = true;

    const texto = document.createElement("p");
    texto.className = "produto-descricao";
    texto.textContent = produto.descricao;
    detalhes.appendChild(texto);

    botao.addEventListener("click", function () {
      const aberto = botao.getAttribute("aria-expanded") === "true";
      botao.setAttribute("aria-expanded", String(!aberto));
      botao.textContent = aberto ? "Saiba mais →" : "Mostrar menos ↑";
      detalhes.hidden = aberto;
      card.classList.toggle("produto-aberto", !aberto);
    });

    card.appendChild(img);
    card.appendChild(titulo);
    card.appendChild(botao);
    card.appendChild(detalhes);

    return card;
  }

  function renderizarCategoria(categoria, produtos) {
    const container = document.querySelector('[data-lista-categoria="' + categoria + '"]');
    if (!container) return;

    container.innerHTML = "";

    produtos.forEach(function (produto) {
      container.appendChild(criarCardProduto(produto));
    });
  }

  function obterTermoBusca() {
    const campo = document.getElementById("busca-produto");
    return campo ? campo.value.trim().toLowerCase() : "";
  }

  function filtrarProdutos(produtos, termo) {
    if (!termo) return produtos;
    return produtos.filter(function (produto) {
      return produto.nome.toLowerCase().indexOf(termo) !== -1;
    });
  }

  function atualizarCatalogo() {
    const termo = obterTermoBusca();
    const filtrados = filtrarProdutos(PRODUTOS, termo);

    Object.keys(CATEGORIAS).forEach(function (categoria) {
      const itens = filtrados.filter(function (p) { return p.categoria === categoria; });
      renderizarCategoria(categoria, itens);

      const secao = document.querySelector('[data-secao-categoria="' + categoria + '"]');
      if (secao) {
        secao.style.display = itens.length === 0 ? "none" : "";
      }
    });
    const contador = document.getElementById("contador-produtos");

if (contador) {
  contador.textContent = filtrados.length + " produtos encontrados";
}

    const mensagem = document.getElementById("produtos-sem-resultado");
    if (mensagem) {
      const nenhum = filtrados.length === 0;
      mensagem.hidden = !nenhum;
      mensagem.textContent = nenhum
        ? 'Nenhum produto encontrado para "' + obterTermoBuscaOriginal() + '".'
        : "";
    }
  }

  function obterTermoBuscaOriginal() {
    const campo = document.getElementById("busca-produto");
    return campo ? campo.value.trim() : "";
  }

  function limparBusca() {
    const campo = document.getElementById("busca-produto");
    if (campo) {
      campo.value = "";
      campo.focus();
    }
    atualizarCatalogo();
  }

  window.Catalogo = {
    atualizarCatalogo: atualizarCatalogo,
    limparBusca: limparBusca
  };

  document.addEventListener("DOMContentLoaded", function () {
    atualizarCatalogo();
  });


})();
