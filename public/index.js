// Lógica da home. O conteúdo (projetos, marcas, título e velocidades) fica em dados.js,
// que precisa ser carregado antes deste arquivo.

const semMovimento = matchMedia('(prefers-reduced-motion: reduce)');
const el = (tag, texto = '') => Object.assign(document.createElement(tag), { textContent: texto });

// Título: o começo troca em loop e cada letra entra acesa em verde.
(async function animarTitulo() {
  if (semMovimento.matches) return;
  const troca = document.querySelector('.troca');
  const espera = ms => new Promise(ok => setTimeout(ok, ms));
  document.querySelector('.titulo').setAttribute('aria-label', 'Ativações, efeitos, jogos e filtros interativos para campanhas de marcas.');
  const frases = TITULO.map(texto => {
    const frase = el('span');
    frase.setAttribute('aria-hidden', 'true');
    frase.append(...[...texto].map(c => el('i', c)));
    return frase;
  });
  troca.replaceChildren(...frases);

  const entrar = (letra, n) => letra.animate([
    { opacity: 0, transform: 'translateY(.5em)', filter: 'blur(8px)', color: '#5fdba4' },
    { opacity: 1, transform: 'translateY(-.08em)', filter: 'blur(0)', color: '#5fdba4', offset: .45 },
    { opacity: 1, transform: 'none', filter: 'blur(0)', color: '#f3f6f5' },
  ], { duration: 1100, delay: n * 32, easing: 'ease-out', fill: 'both' });
  const sair = (letra, n) => letra.animate([
    { opacity: 1, transform: 'none', filter: 'blur(0)', color: '#f3f6f5' },
    { opacity: 0, transform: 'translateY(-.4em)', filter: 'blur(8px)', color: '#5fdba4' },
  ], { duration: 380, delay: n * 10, easing: 'ease-in', fill: 'both' });

  for (let n = 0; ; n = (n + 1) % frases.length) {
    const letras = [...frases[n].children];
    letras.forEach(entrar);
    await espera(TEMPO_TITULO);
    letras.forEach(sair);
    await espera(420);
  }
})();

// Só os vídeos visíveis tocam.
const observador = new IntersectionObserver(itens => {
  for (const { target, isIntersecting } of itens) {
    if (isIntersecting && !semMovimento.matches) target.play().catch(() => {});
    else target.pause();
  }
}, { rootMargin: '0px 150px' });

function cardProjeto(p) {
  const card = el('article');
  card.className = 'card';
  const v = el('video');
  v.muted = v.loop = v.playsInline = true;
  v.preload = 'metadata';
  v.src = '/Assets/videos/' + encodeURIComponent(p.video) + '#t=0.1';
  observador.observe(v);
  card.append(v, el('h2', p.titulo), el('p', p.cliente));
  return card;
}

function logoMarca([nome, arquivo, escala]) {
  const li = el('li'), img = new Image();
  img.alt = nome;
  if (escala) img.style.scale = escala;
  img.onerror = () => img.replaceWith(el('span', nome));
  img.src = '/Assets/logos/' + encodeURIComponent(arquivo);
  li.append(img);
  return li;
}

function faixa(area, itens, criar, velocidade) {
  const trilho = area.querySelector('.trilho');
  let largura = 1, x = 0, vel = 0, pausada = false, arrasto = null, antes = performance.now();

  function sequencia() {
    const copia = trilho.children.length > 0;
    for (const item of itens) {
      const no = criar(item);
      if (copia) no.setAttribute('aria-hidden', 'true');
      trilho.append(no);
    }
  }
  function medir() {
    if (!area.isConnected) return;
    const c = trilho.children;
    largura = c[itens.length].getBoundingClientRect().left - c[0].getBoundingClientRect().left;
    while (c.length < itens.length * (Math.ceil(innerWidth / largura) + 1)) sequencia();
  }
  sequencia(); sequencia(); medir();
  addEventListener('resize', medir);

  area.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') pausada = true; });
  area.addEventListener('pointerleave', () => { pausada = false; });
  area.addEventListener('pointerdown', e => {
    if (e.button) return;
    arrasto = { x: e.clientX, t: e.timeStamp };
    vel = 0;
    area.setPointerCapture(e.pointerId);
    area.classList.add('arrastando');
  });
  area.addEventListener('pointermove', e => {
    if (!arrasto) return;
    const dx = e.clientX - arrasto.x, dt = Math.max(e.timeStamp - arrasto.t, 1);
    x -= dx;
    vel = Math.max(-2500, Math.min(2500, -dx / dt * 1000));
    arrasto = { x: e.clientX, t: e.timeStamp };
  });
  const soltar = () => { arrasto = null; area.classList.remove('arrastando'); };
  area.addEventListener('pointerup', soltar);
  area.addEventListener('pointercancel', soltar);

  requestAnimationFrame(function quadro(agora) {
    if (!area.isConnected) return;
    const dt = Math.min(Math.max(agora - antes, 0) / 1000, .05);
    antes = agora;
    if (!arrasto) {
      const alvo = pausada || semMovimento.matches ? 0 : velocidade;
      vel += (alvo - vel) * (1 - Math.exp(-4 * dt));
      x += vel * dt;
    }
    x = ((x % largura) + largura) % largura;
    trilho.style.transform = `translate3d(${-x}px,0,0)`;
    requestAnimationFrame(quadro);
  });
}

faixa(document.querySelector('.projetos'), PROJETOS, cardProjeto, VELOCIDADE_PROJETOS);

// Marcas em duas linhas, em sentidos opostos.
const metade = Math.ceil(MARCAS.length / 2);
[MARCAS.slice(0, metade), MARCAS.slice(metade)].forEach((itens, n) => {
  const area = el('div'), ul = el('ul');
  area.className = 'faixa';
  ul.className = 'trilho';
  area.append(ul);
  document.querySelector('.clientes').append(area);
  faixa(area, itens, logoMarca, n ? -VELOCIDADE_MARCAS : VELOCIDADE_MARCAS);
});
