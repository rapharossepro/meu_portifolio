// Jogo da página inicial: um voo pelas etapas da carreira
(() => {
  const palco = document.querySelector('#jogo');
  if (!palco) return;
  const tela = palco.querySelector('canvas');
  const c = tela.getContext('2d');
  const $ = (id) => document.querySelector(id);
  const capa = $('#capa'), fim = $('#fim'), aviso = $('#aviso'), painel = $('#painel'), pausa = $('#pausa');

  // Etapas do voo. Para mudar um texto do jogo, edite aqui.
  const ETAPAS = [
    { x: 900, tipo: 'oficina', titulo: 'Eletrônica', texto: 'Aos 14 anos, consertei meu PlayStation com um ferro de solda. Depois me formei em Eletrônica na FAETEC.' },
    { x: 2100, tipo: 'antena', titulo: 'Redes e suporte', texto: 'Na Secretaria de Educação de Maricá, cuidei de computadores, redes e suporte.' },
    { x: 3300, tipo: 'servidores', titulo: 'Nuvem', texto: 'Conquistei a AWS Cloud Practitioner e virei mentor: 8 alunos aprovados.' },
    { x: 4500, tipo: 'hangar', titulo: 'Aeronáutica', texto: 'Hoje sou projetista trainee de sistemas aeronáuticos na DESAER.' },
    { x: 5800, tipo: 'farol', titulo: 'Cibersegurança', texto: 'O próximo destino, junto com DevSecOps e infraestrutura.' },
  ];
  const FERRAMENTAS = [['HTML', 1450, 160], ['CSS', 2000, 340], ['Python', 2750, 140], ['AWS', 3750, 330], ['IA', 5050, 170]];
  const NUVENS = [[1720, 300], [2430, 250], [3060, 300], [3480, 150], [4130, 190], [4760, 320], [5400, 290]];
  const FINAL = 6250, CHAO = 445, ALTURA = 600;

  let L = 1000, escala = 1, estado = 'capa', antes = 0, tempo = 0;
  let voo, teclas = {}, alvo = null;
  const zerar = () => { voo = { x: 0, y: 300, vy: 0, bate: 0, etapa: -1, pegas: new Set(), batidas: new Set() }; alvo = null; };
  zerar();

  function medir() {
    const r = tela.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    tela.width = r.width * d; tela.height = r.height * d;
    escala = tela.height / ALTURA; L = tela.width / escala;
    desenhar();
  }
  const posAviao = () => Math.min(260, L * .25);

  // Desenho
  const misturar = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join()})`;
  function ret(x, y, w, h, cor) { c.fillStyle = cor; c.fillRect(x, y, w, h); }
  function forma(pontos, cor) { c.fillStyle = cor; c.beginPath(); pontos.forEach(([x, y]) => c.lineTo(x, y)); c.fill(); }

  function ceu(p) {
    const g = c.createLinearGradient(0, 0, 0, CHAO);
    g.addColorStop(0, misturar([11, 20, 32], [30, 50, 82], p));
    g.addColorStop(1, misturar([28, 48, 66], [214, 104, 84], p));
    c.fillStyle = g; c.fillRect(0, 0, L, ALTURA);
    c.fillStyle = '#eef3f6';
    for (let i = 0; i < 70; i++) {
      const x = (((i * 197.3 - voo.x * .04) % (L + 20)) + L + 20) % (L + 20);
      c.globalAlpha = (1 - p) * (.25 + (i % 5) * .13);
      c.fillRect(x, (i * 83.7) % 340, i % 4 ? 2 : 3, i % 4 ? 2 : 3);
    }
    c.globalAlpha = 1;
  }
  function serra(fator, base, alto, cor) {
    c.fillStyle = cor; c.beginPath(); c.moveTo(0, CHAO);
    for (let x = 0; x <= L + 12; x += 12) {
      const m = x + voo.x * fator;
      c.lineTo(x, base - alto * (.5 + .3 * Math.sin(m * .006) + .2 * Math.sin(m * .017 + 2)));
    }
    c.lineTo(L + 12, CHAO); c.fill();
  }
  function construcao(tipo, x) {
    c.save(); c.translate(x, CHAO);
    const A = '#24394b', B = '#35506a', V = '#cf2626', J = '#ffd9a0';
    if (tipo === 'oficina') {
      ret(-70, -70, 140, 70, A); forma([[-82, -70], [0, -112], [82, -70]], V);
      ret(-50, -46, 36, 26, J); ret(16, -50, 34, 50, B);
    } else if (tipo === 'antena') {
      ret(-90, -48, 70, 48, A); ret(-78, -34, 18, 14, J); ret(-50, -34, 18, 14, J);
      c.strokeStyle = '#afbeca'; c.lineWidth = 4; c.beginPath();
      c.moveTo(5, 0); c.lineTo(30, -150); c.lineTo(55, 0); c.moveTo(12, -45); c.lineTo(48, -45); c.moveTo(20, -90); c.lineTo(40, -90); c.stroke();
      c.strokeStyle = V; for (const r of [16, 28]) { c.beginPath(); c.arc(30, -154, r, -2.4, -.74); c.stroke(); }
    } else if (tipo === 'servidores') {
      for (let i = 0; i < 3; i++) {
        ret(-86 + i * 60, -105, 50, 105, i % 2 ? B : A);
        for (let j = 0; j < 5; j++) { ret(-78 + i * 60, -95 + j * 19, 22, 5, '#afbeca'); ret(-48 + i * 60, -95 + j * 19, 5, 5, (i + j) % 3 ? '#7fe0b0' : '#ff8479'); }
      }
    } else if (tipo === 'hangar') {
      c.fillStyle = A; c.beginPath(); c.moveTo(-110, 0); c.lineTo(-110, -45); c.quadraticCurveTo(0, -135, 110, -45); c.lineTo(110, 0); c.fill();
      ret(-75, -52, 150, 52, J); for (let i = -75; i <= 75; i += 30) ret(i - 2, -52, 4, 52, A);
      ret(-110, -4, 220, 4, V);
    } else {
      c.fillStyle = 'rgba(255,217,160,.28)'; c.beginPath(); c.moveTo(0, -168); c.lineTo(-330, -260); c.lineTo(-330, -130); c.fill();
      forma([[-26, 0], [-17, -150], [17, -150], [26, 0]], '#eef3f6');
      forma([[-23, -50], [-20, -90], [20, -90], [23, -50]], V);
      ret(-15, -182, 30, 32, J); forma([[-22, -182], [0, -205], [22, -182]], V);
    }
    c.restore();
  }
  function nuvem(x, y, bateu) {
    c.fillStyle = bateu ? '#5f7284' : '#8597a7'; c.beginPath();
    for (const [a, b, r] of [[-38, 6, 24], [-10, -10, 32], [26, -2, 27], [48, 10, 17]]) { c.moveTo(x + a + r, y + b); c.arc(x + a, y + b, r, 0, 7); }
    c.fill();
    if (!bateu) forma([[x + 4, y + 26], [x - 12, y + 54], [x + 1, y + 52], [x - 7, y + 78], [x + 19, y + 44], [x + 6, y + 45], [x + 16, y + 26]], '#ffd15c');
  }
  function ferramenta(nome, x, y) {
    c.font = '600 20px Barlow, sans-serif'; c.textAlign = 'center';
    const w = c.measureText(nome).width + 30, b = Math.sin(tempo * 3 + x) * 5;
    ret(x - w / 2, y - 19 + b, w, 38, '#eef3f6'); ret(x - w / 2, y + 15 + b, w, 4, '#cf2626');
    c.fillStyle = '#101b26'; c.fillText(nome, x, y + 6 + b);
  }
  function aviao(x, y) {
    c.save(); c.translate(x, y); c.rotate(Math.max(-.35, Math.min(.35, voo.vy / 900)) + (voo.bate > 0 ? Math.sin(tempo * 40) * .08 : 0));
    forma([[-52, -4], [-66, -38], [-48, -38], [-26, -8]], '#cf2626');
    c.fillStyle = '#eef3f6'; c.beginPath(); c.moveTo(-60, -5);
    c.quadraticCurveTo(-10, -20, 28, -15); c.quadraticCurveTo(52, -11, 54, 1); c.quadraticCurveTo(48, 16, 18, 17); c.quadraticCurveTo(-24, 16, -60, -5); c.fill();
    c.fillStyle = '#24394b'; c.beginPath(); c.moveTo(12, -15); c.quadraticCurveTo(20, -31, 38, -13); c.fill();
    for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(-20 + i * 13, -4, 4, 0, 7); c.fill(); }
    forma([[14, 5], [-14, 5], [-36, 27], [-20, 27]], '#cf2626');
    forma([[-44, -6], [-60, -6], [-74, 3], [-62, 3]], '#afbeca');
    ret(53, -4, 6, 9, '#afbeca');
    const h = 27 * Math.abs(Math.sin(tempo * 32)) + 3;
    c.globalAlpha = .75; ret(58, -h, 4, h * 2, '#eef3f6');
    c.restore();
  }
  function desenhar() {
    c.setTransform(escala, 0, 0, escala, 0, 0);
    const p = Math.min(1, voo.x / FINAL), px = posAviao(), tx = (x) => x - voo.x + px;
    ceu(p);
    serra(.15, CHAO, 210, misturar([24, 41, 57], [92, 62, 84], p));
    serra(.4, CHAO, 115, misturar([20, 34, 47], [52, 44, 66], p));
    ret(0, CHAO, L, ALTURA - CHAO, '#0d1620'); ret(0, CHAO, L, 3, '#3a4f62');
    for (let x = -((voo.x) % 90); x < L; x += 90) ret(x, CHAO + 58, 45, 4, '#3a4f62');
    ETAPAS.forEach((e) => { const x = tx(e.x); if (x > -360 && x < L + 360) { construcao(e.tipo, x); } });
    if (estado !== 'capa') {
      NUVENS.forEach(([x, y], i) => { const X = tx(x); if (X > -90 && X < L + 90) nuvem(X, y, voo.batidas.has(i)); });
      FERRAMENTAS.forEach(([n, x, y]) => { const X = tx(x); if (!voo.pegas.has(n) && X > -90 && X < L + 90) ferramenta(n, X, y); });
      if (estado !== 'fim') aviao(px, voo.y);
    }
  }

  // Regras
  function avisar(titulo, texto) { aviso.hidden = false; aviso.replaceChildren(Object.assign(document.createElement('strong'), { textContent: titulo }), document.createTextNode(texto)); }
  function contar() { painel.textContent = `Ferramentas: ${voo.pegas.size} de ${FERRAMENTAS.length}`; }

  function atualizar(dt) {
    voo.bate = Math.max(0, voo.bate - dt);
    voo.x += (voo.bate > 0 ? 90 : 185) * dt;
    const dir = (teclas.baixo ? 1 : 0) - (teclas.cima ? 1 : 0);
    let quer = dir * 330;
    if (dir) alvo = null; else if (alvo !== null) quer = Math.max(-420, Math.min(420, (alvo - voo.y) * 6));
    voo.vy += (quer - voo.vy) * Math.min(1, dt * 9);
    voo.y = Math.max(95, Math.min(385, voo.y + voo.vy * dt));
    FERRAMENTAS.forEach(([n, x, y]) => { if (!voo.pegas.has(n) && Math.abs(x - voo.x) < 75 && Math.abs(y - voo.y) < 48) { voo.pegas.add(n); contar(); } });
    NUVENS.forEach(([x, y], i) => { if (!voo.batidas.has(i) && Math.abs(x - voo.x) < 85 && Math.abs(y - voo.y) < 44) { voo.batidas.add(i); voo.bate = 1.1; } });
    const prox = ETAPAS[voo.etapa + 1];
    if (prox && voo.x > prox.x - 260) { voo.etapa++; avisar(prox.titulo, prox.texto); }
    if (voo.x >= FINAL) terminar();
  }
  function quadro(agora) {
    if (estado !== 'voando') return;
    const dt = Math.min(.04, (agora - antes) / 1000); antes = agora; tempo += dt;
    atualizar(dt); desenhar(); requestAnimationFrame(quadro);
  }
  function voar() { estado = 'voando'; palco.classList.add('voando'); antes = performance.now(); pausa.textContent = 'Pausar'; requestAnimationFrame(quadro); }
  function pausar() { if (estado !== 'voando') return; estado = 'pausado'; palco.classList.remove('voando'); teclas = {}; pausa.textContent = 'Continuar'; }
  function decolar() {
    zerar(); teclas = {}; contar(); capa.hidden = fim.hidden = true; painel.hidden = pausa.hidden = false;
    avisar('Decolagem', 'Use as setas para cima e para baixo, ou arraste na tela. Pegue as ferramentas e desvie das nuvens.');
    voar(); tela.focus({ preventScroll: true });
  }
  function terminar() {
    estado = 'fim'; desenhar(); palco.classList.remove('voando'); aviso.hidden = painel.hidden = pausa.hidden = true; fim.hidden = false;
    const n = voo.pegas.size;
    $('#resultado').textContent = n === FERRAMENTAS.length ? 'Você pegou todas as ferramentas que eu uso.' : `Você pegou ${n} de ${FERRAMENTAS.length} ferramentas. Dá para tentar de novo.`;
    fim.querySelector('h2').focus({ preventScroll: true });
  }

  $('#decolar').addEventListener('click', decolar);
  $('#de-novo').addEventListener('click', decolar);
  pausa.addEventListener('click', () => (estado === 'voando' ? pausar() : (voar(), tela.focus({ preventScroll: true }))));
  const TECLA = { ArrowUp: 'cima', w: 'cima', W: 'cima', ArrowDown: 'baixo', s: 'baixo', S: 'baixo' };
  addEventListener('keydown', (e) => {
    if (estado !== 'voando') return;
    if (e.key === 'Escape') return pausar();
    if (TECLA[e.key]) { teclas[TECLA[e.key]] = true; e.preventDefault(); }
  });
  addEventListener('keyup', (e) => { if (TECLA[e.key]) teclas[TECLA[e.key]] = false; });
  const mirar = (e) => { if (estado === 'voando') alvo = (e.clientY - tela.getBoundingClientRect().top) / tela.clientHeight * ALTURA; };
  tela.addEventListener('pointerdown', mirar);
  tela.addEventListener('pointermove', mirar);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pausar(); });
  addEventListener('blur', pausar);
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) pausar(); }).observe(tela);
  new ResizeObserver(medir).observe(tela);
  document.fonts.load('600 20px Barlow').then(desenhar);
})();
