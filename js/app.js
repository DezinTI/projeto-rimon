let catalogo = null;
let pedidoAtual = null;
let filtroAtivo = 'todos';

const app = document.getElementById('app');
const SPANS = ['card--span-5', 'card--span-4', 'card--span-6', 'card--span-7', 'card--span-4', 'card--span-5'];

async function init() {
  try {
    const res = await fetch('data/produtos.json');
    catalogo = await res.json();
  } catch {
    app.innerHTML = '<div class="erro"><h2 class="erro__titulo">Erro ao carregar catálogo</h2><p>Verifique sua conexão e tente novamente.</p></div>';
    return;
  }

  window.addEventListener('hashchange', render);
  document.addEventListener('click', handleNavClick);
  render();
}

function handleNavClick(e) {
  const nav = e.target.closest('[data-nav]');
  if (nav) {
    e.preventDefault();
    location.hash = '#/';
  }
}

function parseRoute() {
  const hash = location.hash.slice(2) || '';
  const parts = hash.split('/').filter(Boolean);

  if (parts[0] === 'produto' && parts[1]) return { view: 'produto', id: parts[1] };
  if (parts[0] === 'confirmacao') return { view: 'confirmacao' };
  return { view: 'catalogo' };
}

function render() {
  const route = parseRoute();

  switch (route.view) {
    case 'produto':
      renderProduto(route.id);
      break;
    case 'confirmacao':
      renderConfirmacao();
      break;
    default:
      renderCatalogo();
  }

  window.scrollTo(0, 0);
}

function formatarPreco(preco) {
  return preco.toFixed(2).replace('.', ',');
}

function gerarLinkWhatsApp({ nome, marca, tamanho, cor, preco }) {
  const linhas = [
    'Olá! Vim pelo site da Rimon e quero finalizar um pedido:',
    '',
    `📦 Produto: ${nome}`,
    `🏷️ Marca: ${marca}`,
  ];
  if (cor) linhas.push(`🎨 Cor: ${cor}`);
  linhas.push(
    `📏 Tamanho: ${tamanho}`,
    `💰 Preço: R$ ${formatarPreco(preco)}`,
    '',
    'Aguardo retorno!'
  );
  const mensagem = linhas.join('\n');
  return `https://wa.me/${CONFIG.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
}

function renderCatalogo() {
  const produtos = filtroAtivo === 'todos'
    ? catalogo.produtos
    : catalogo.produtos.filter(p => p.categoria === filtroAtivo);

  const categorias = ['todos', ...new Set(catalogo.produtos.map(p => p.categoria))];

  app.innerHTML = `
    <section class="hero">
      <h1 class="hero__titulo">Rimon</h1>
      <p class="hero__subtitulo">${CONFIG.loja.tagline}</p>
    </section>

    <nav class="filtros" aria-label="Filtrar por categoria">
      ${categorias.map(cat => `
        <button class="filtro-btn ${filtroAtivo === cat ? 'filtro-btn--ativo' : ''}"
                data-filtro="${cat}">
          ${cat === 'todos' ? 'Todos' : cat.charAt(0).toUpperCase() + cat.slice(1)}
        </button>
      `).join('')}
    </nav>

    <div class="catalogo">
      ${produtos.map((p, i) => `
        <article class="card ${SPANS[i % SPANS.length]}" data-id="${p.id}" role="button" tabindex="0">
          <span class="card__badge-marca">${p.marca}</span>
          ${p.tag ? `<span class="card__tag">${p.tag}</span>` : ''}
          <div class="card__img-wrap">
            <img src="${p.imagem}" alt="${p.nome}" loading="lazy">
          </div>
          <div class="card__info">
            <h2 class="card__nome">${p.nome}</h2>
            <p class="card__preco">R$ ${formatarPreco(p.preco)}</p>
          </div>
        </article>
      `).join('')}
    </div>
  `;

  app.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
      location.hash = `#/produto/${card.dataset.id}`;
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter') location.hash = `#/produto/${card.dataset.id}`;
    });
  });

  app.querySelectorAll('[data-filtro]').forEach(btn => {
    btn.addEventListener('click', () => {
      filtroAtivo = btn.dataset.filtro;
      renderCatalogo();
    });
  });
}

function renderProduto(id) {
  const produto = catalogo.produtos.find(p => p.id === id);

  if (!produto) {
    app.innerHTML = `
      <div class="erro">
        <h2 class="erro__titulo">Produto não encontrado</h2>
        <p>O item que você procura não está no catálogo.</p>
        <br>
        <a href="#/" class="btn btn--secundario" data-nav="home">Voltar ao catálogo</a>
      </div>
    `;
    return;
  }

  const temCores = produto.cores && produto.cores.length > 0;
  const corInicial = temCores ? produto.cores[0].nome : null;

  app.innerHTML = `
    <div class="produto" data-produto-id="${produto.id}">
      <div class="produto__img">
        <img src="${produto.imagem}" alt="${produto.nome}">
      </div>
      <div class="produto__detalhes">
        <p class="produto__marca">${produto.marca} · ${produto.categoria}</p>
        <h1 class="produto__nome">${produto.nome}</h1>
        <p class="produto__preco">R$ ${formatarPreco(produto.preco)}</p>
        ${produto.descricao ? `<p class="produto__descricao">${produto.descricao}</p>` : ''}

        ${!produto.disponivel ? '<p class="indisponivel">Produto indisponível no momento.</p>' : ''}

        ${temCores ? `
          <p class="secao-label">Cor</p>
          <div class="opcoes opcoes-cor">
            ${produto.cores.map((c, i) => `
              <button class="opcao-btn opcao-cor ${i === 0 ? 'opcao-btn--ativo' : ''}" data-cor="${c.nome}">
                <span class="opcao-cor__swatch" style="background:${c.hex}"></span>
                ${c.nome}
              </button>
            `).join('')}
          </div>
        ` : ''}

        <p class="secao-label">Tamanho</p>
        <div class="opcoes opcoes-tamanho">
          ${produto.tamanhos.map(t => `
            <button class="opcao-btn" data-tamanho="${t}">${t}</button>
          `).join('')}
        </div>

        <div class="acoes">
          <button class="btn btn--marca" id="btn-quero" disabled ${!produto.disponivel ? 'disabled' : ''}>
            Quero esse
          </button>
          <a href="#/" class="btn btn--secundario" data-nav="home">Voltar ao catálogo</a>
        </div>
      </div>
    </div>
  `;

  const estado = { tamanho: null, cor: corInicial };
  const btnQuero = document.getElementById('btn-quero');

  function atualizarBtn() {
    btnQuero.disabled = !estado.tamanho || !produto.disponivel;
  }

  app.querySelectorAll('[data-tamanho]').forEach(btn => {
    btn.addEventListener('click', () => {
      app.querySelectorAll('[data-tamanho]').forEach(b => b.classList.remove('opcao-btn--ativo'));
      btn.classList.add('opcao-btn--ativo');
      estado.tamanho = btn.dataset.tamanho;
      atualizarBtn();
    });
  });

  app.querySelectorAll('[data-cor]').forEach(btn => {
    btn.addEventListener('click', () => {
      app.querySelectorAll('[data-cor]').forEach(b => b.classList.remove('opcao-btn--ativo'));
      btn.classList.add('opcao-btn--ativo');
      estado.cor = btn.dataset.cor;
    });
  });

  btnQuero.addEventListener('click', () => {
    if (!estado.tamanho) return;
    pedidoAtual = {
      produtoId: produto.id,
      nome: produto.nome,
      marca: produto.marca,
      preco: produto.preco,
      tamanho: estado.tamanho,
      cor: estado.cor
    };
    location.hash = '#/confirmacao';
  });
}

function renderConfirmacao() {
  if (!pedidoAtual) {
    location.hash = '#/';
    return;
  }

  const { nome, marca, preco, tamanho, cor } = pedidoAtual;
  const linkWa = gerarLinkWhatsApp({ nome, marca, tamanho, cor, preco });

  app.innerHTML = `
    <div class="confirmacao">
      <h1 class="confirmacao__titulo">Resumo do pedido</h1>

      <div class="resumo">
        <div class="resumo__item">
          <span class="resumo__label">Produto</span>
          <span>${nome}</span>
        </div>
        <div class="resumo__item">
          <span class="resumo__label">Marca</span>
          <span>${marca}</span>
        </div>
        ${cor ? `
          <div class="resumo__item">
            <span class="resumo__label">Cor</span>
            <span>${cor}</span>
          </div>
        ` : ''}
        <div class="resumo__item">
          <span class="resumo__label">Tamanho</span>
          <span>${tamanho}</span>
        </div>
        <div class="resumo__item">
          <span class="resumo__label">Total</span>
          <span>R$ ${formatarPreco(preco)}</span>
        </div>
      </div>

      <div class="acoes" style="max-width:100%">
        <a href="${linkWa}" target="_blank" rel="noopener" class="btn btn--primario">
          Finalizar no WhatsApp
        </a>
        <a href="#/produto/${pedidoAtual.produtoId}" class="btn btn--secundario">Alterar tamanho</a>
        <a href="#/" class="btn btn--secundario" data-nav="home">Escolher outro</a>
      </div>
    </div>
  `;
}

init();
