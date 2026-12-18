# ALUNOS
## Apolo Gabriel Araújo Costa
## André Rian Dutra de Medeiros
## Victor Gabriel Linhares Araújo


# Massas-Jucurutu

## Informações do Projeto
- **Nome do projeto:** Massas Jucurutu
- **Tema escolhido:** Página institucional/catálogo da indústria de biscoitos e massas alimentícias Massas Jucurutu
- **Tipo de layout escolhido:** Institucional / Catálogo (Landing page com apresentação da empresa e catálogo de produtos)
- **Disciplina:** Design Web 1M
- **Data de entrega:** 31/10/2026
- **Formato:** Trabalho em grupo

## Objetivo da Página
Desenvolver uma interface web autoral para a marca Massas Jucurutu, aplicando a metodologia BEM (Block, Element, Modifier), componentes reutilizáveis e Flexbox para organização do layout, com objetivo de apresentar a empresa e seu catálogo de produtos.

## Funcionalidades adicionadas (catálogo interativo)
- Renderização dinâmica dos produtos na página `Produtos.html` a partir de um array de objetos em JavaScript.
- Campo de pesquisa para filtrar produtos pelo nome (case-insensitive), com atualização em tempo real.
- Botão para limpar/restaurar a listagem completa e suporte à tecla `Esc` no campo de busca.
- Mensagem de feedback quando nenhum produto é encontrado.
- Botão "Saiba mais" em cada card para exibir/ocultar a descrição do produto (interação individual por item).
- Organização do código em arquivos separados por responsabilidade (`dados`, `catálogo`, `busca`).

## Tecnologias utilizadas
- HTML5
- CSS3 (Flexbox, componentes modulares)
- JavaScript puro (Vanilla JS), manipulação do DOM e eventos (`addEventListener`)

## Organização dos arquivos
- `index.html` - Página principal
- `Produtos.html` - Página de catálogo de produtos (com área de busca e containers para renderização dinâmica)
- `QuemSomos.html` - Página sobre a empresa
- `componentes.html` - Biblioteca de componentes
- `css/style.css` - Arquivo CSS principal (importa os componentes)
- `components/` - Componentes CSS/HTML/JS modulares (navbar, footer, cards, etc.)
- `assets/` - Imagens e logotipos
- `js/dados-produtos.js` - Array de objetos com os dados dos produtos
- `js/catalogo.js` - Geração dos cards, renderização por categoria e controle de exibição
- `js/busca.js` - Controle do campo de pesquisa e eventos de filtragem/limpeza
- `docs/diario-de-bordo.md` - Diário de bordo com registro do processo
- `docs/wireframe.md` - Wireframe e planejamento do projeto

## Como funciona (array, renderização e busca)
- **Array de produtos:** `js/dados-produtos.js` define o array `PRODUTOS`, onde cada item é um objeto com `id`, `nome`, `categoria`, `imagem` e `descricao`.
- **Renderização dinâmica:** `js/catalogo.js` percorre os produtos e cria os cards no DOM com `createElement`, reaproveitando as classes CSS existentes (`produtos_item`, `item_img`, `btn-saiba`). Os cards são inseridos nas listas de cada categoria (`tradicionais` e `especiais`).
- **Busca:** `js/busca.js` escuta o evento `input` no campo de pesquisa (via `addEventListener`) e chama a atualização do catálogo. A filtragem compara o nome do produto em minúsculas (`toLowerCase()`), permitindo busca sem diferenciar maiúsculas/minúsculas. Quando não há resultados, uma mensagem é exibida e as seções vazias são ocultadas.

## Componentes e estruturas reaproveitados do projeto anterior
- Layout e identidade visual existentes (cores, tipografia Fredoka, hero, seções e cards).
- Componentes de `navbar` e `footer` carregados dinamicamente (`components/navbar.js` e `components/footer.js`).
- Estrutura da página `Produtos.html` (hero e organização por categorias).
- Classes e estilos originais de produtos (`.produtos`, `.produtos-lista`, `.produtos_item`, `.item_img`, `.btn-saiba`, etc.).
- Imagens do catálogo já existentes na pasta `assets/`.

## Componentes Simples
- **Botões:** `.produtos-btn`, `.btn-saiba` - Botões para ações e navegação
- **Badge:** `.hero__badge` - Etiqueta/identificador visual
- **Links de navegação:** `.nav__link` - Links do menu de navegação
- **Texto do rodapé:** `.footer-text` - Links/informações do footer
- **Ícones:** `.footer-icons` - Ícones de redes sociais

## Componentes Compostos
- **Navbar (Cabeçalho):** Componente com logo e links de navegação
- **Hero:** Composto por logo/badge, título e texto descritivo
- **About/Quem Somos:** Composto por imagem da fábrica e cards com informações da empresa
- **Card de Produto (`.produtos_item`):** Composto por imagem, título do produto e botão
- **Lista de Produtos (`.produtos-lista`):** Composto por múltiplos cards de produtos organizados com Flexbox
- **Footer:** Composto por links, ícones de redes sociais e copyright
- **Seções do Catálogo:** Headers com ícones, títulos e descrições

## Uso do Flexbox
O Flexbox foi utilizado em diversos pontos do projeto:
- **Navbar:** Alinhamento horizontal do logo e links de navegação
- **Hero:** Layout em coluna com centralização (`flex-direction: column`, `align-items: center`)
- **About:** Layout lado a lado entre imagem e texto (`display: flex`)
- **Lista de Produtos (`.produtos-lista`):** Organização em grid/flex conforme estilos do projeto, com adaptação responsiva
- **Footer:** Alinhamento e distribuição dos elementos
- **Cards e seções:** Alinhamento e espaçamento dos componentes

## Vídeo de apresentação
- Link do vídeo: [INSERIR LINK AQUI]

## Diário de Bordo
O registro completo do desenvolvimento e decisões do grupo está em: [docs/diario-de-bordo.md](docs/diario-de-bordo.md)

## Observações sobre o Uso de IA
O projeto foi desenvolvido de forma autoral pelo grupo. A IA foi utilizada apenas para consultas pontuais quando necessário, com todas as decisões e adaptações feitas pelos integrantes. O uso foi registrado no diário de bordo.

## Instruções para Abrir o Projeto

1. Clone o repositório
2. Inicie um servidor local na pasta do projeto:

   ```bash
   python -m http.server 8000
   ```

3. Abra `http://localhost:8000` no navegador
4. Navegue entre as páginas através do menu de navegação

> **Importante:** não abra o `index.html` diretamente pelo navegador (`file://`). A navbar e o rodapé são carregados via `fetch`, e o navegador bloqueia essas requisições quando o arquivo é aberto localmente — a página aparece sem menu e sem rodapé. Por isso é necessário usar o servidor local.

## Padrão Utilizado
- **Metodologia:** BEM (Block, Element, Modifier)
- **Layout:** Flexbox
- **Tecnologias:** HTML5, CSS3, JavaScript (sem frameworks)

## Como está ficando (https://ApoloGabr1el.github.io/Massas-Jucurutu/)
