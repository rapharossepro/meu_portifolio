// Missão 3D: jogo de tiro com 5 fases. Usa js/vendor/three.min.js
(() => {
  const $ = (id) => document.querySelector(id);
  const palco = $('#missao'), tela = palco.querySelector('canvas');
  const T = THREE;

  // Textos, cores e dificuldade: mude aqui
  const FASES = [
    { nome: 'Eletrônica', texto: 'Onde tudo começou: um PlayStation quebrado e um ferro de solda.', chefe: 'Curto-circuito', vida: 45,
      poder: 'Tiro duplo', efeito: 'Seu avião agora dispara dois tiros de cada vez.', ceu: '#0c2a2a', chao: '#11493d', cenario: 'placa' },
    { nome: 'Redes e suporte', texto: 'Computadores, redes e suporte na Secretaria de Educação de Maricá.', chefe: 'Rede fora do ar', vida: 95,
      poder: 'Tiro em leque', efeito: 'Dois tiros extras abrem para os lados.', ceu: '#131d33', chao: '#1a2638', cenario: 'cidade' },
    { nome: 'Nuvem', texto: 'Certificação AWS e uma mentoria com 8 alunos aprovados.', chefe: 'Servidor sobrecarregado', vida: 140,
      poder: 'Mísseis teleguiados', efeito: 'Eles saem sozinhos e perseguem o alvo mais próximo.', ceu: '#6e9cc0', chao: '#4d80a8', cenario: 'nuvens' },
    { nome: 'Aeronáutica', texto: 'Hoje: projetista trainee de sistemas aeronáuticos na DESAER.', chefe: 'Tempestade perfeita', vida: 185,
      poder: 'Firewall', efeito: 'Uma onda que limpa a tela. Aperte X ou toque no botão quando estiver pronto.', ceu: '#c9705a', chao: '#1d4f66', cenario: 'ilhas' },
    { nome: 'Cibersegurança', texto: 'O próximo destino, junto com DevSecOps e infraestrutura.', chefe: 'Ransomware', vida: 270,
      ceu: '#0b0f1f', chao: '#101630', cenario: 'cofre' },
  ];
  // Três peças por fase, na ordem em que aparecem. Juntas, formam o troféu
  const PECAS = ['Fuselagem', 'Radome', 'Cabine', 'Carenagem asa-fuselagem (WFF)', 'Asa esquerda', 'Asa direita', 'Aileron esquerdo', 'Aileron direito', 'Flapes',
    'Motor esquerdo', 'Motor direito', 'Hélices', 'Trem de pouso esquerdo', 'Trem de pouso direito', 'Cauda'];
  const POR_FASE = 3;
  const DURACAO = 24, VIDAS = 5, CARGA = 12;

  let desenhista;
  try { desenhista = new T.WebGLRenderer({ canvas: tela, antialias: true }); }
  catch { $('#inicio-texto').textContent = 'Este navegador não conseguiu abrir gráficos 3D. Tente em outro navegador ou jogue o voo da página inicial.'; $('#comecar').hidden = true; return; }

  const cena = new T.Scene(); cena.fog = new T.Fog('#000', 38, 95); cena.background = new T.Color('#000');
  const camera = new T.PerspectiveCamera(50, 1, .1, 200);
  cena.add(new T.HemisphereLight('#ffffff', '#506070', 2.1));
  const sol = new T.DirectionalLight('#fff1dc', 2.4); sol.position.set(-8, 16, 10); cena.add(sol);

  // Peças 3D
  const cores = {};
  const mat = (cor, brilho) => cores[cor + !!brilho] ??= brilho ? new T.MeshBasicMaterial({ color: cor }) : new T.MeshStandardMaterial({ color: cor, flatShading: true, roughness: .7 });
  const geos = {};
  const geo = (tipo, ...n) => geos[tipo + n] ??= new T[tipo + 'Geometry'](...n);
  function peca(pai, g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const p = new T.Mesh(g, m); p.position.set(x, y, z); p.rotation.set(rx, ry, rz); pai.add(p); return p; }

  // O avião é montado com as mesmas peças que o jogador recolhe
  function criarParte(n, ouro) {
    const g = new T.Group(), m = (cor) => mat(ouro || cor), l = [4, 6, 9, 12].includes(n) ? -1 : 1;
    const asa = (lado, w, d, x, z, cor) => peca(g, geo('Box', w, .1, d), m(cor), lado * x, -.12 + (x - 1.5) * .07, z, 0, lado * -.16, lado * .07);
    if (n === 0) { peca(g, geo('Cylinder', .42, .42, 2.2, 10), m('#eef3f6'), 0, 0, 0, Math.PI / 2); peca(g, geo('Cone', .42, 1.5, 10), m('#eef3f6'), 0, 0, 1.85, Math.PI / 2); }
    if (n === 1) peca(g, geo('Cone', .42, .9, 10), m('#eef3f6'), 0, 0, -1.55, -Math.PI / 2);
    if (n === 2) peca(g, geo('Sphere', .33, 10, 8), mat('#1d3346'), 0, .27, -.85);
    if (n === 3) peca(g, geo('Box', 1, .3, 1.1), m('#a31d1d'), 0, -.24, .1);
    if (n === 4 || n === 5) asa(l, 2.6, .55, 1.5, 0, '#cf2626');
    if (n === 6 || n === 7) asa(l, 1, .18, 2.3, .52, '#eef3f6');
    if (n === 8) for (const k of [-1, 1]) asa(k, 1.1, .18, 1.1, .33, '#a31d1d');
    if (n === 9 || n === 10) peca(g, geo('Cylinder', .2, .24, 1.1, 8), m('#1d3346'), l * 1.25, -.08, -.35, Math.PI / 2);
    if (n === 11) for (const k of [-1, 1]) peca(g, geo('Box', 1.15, .09, .05), m('#afbeca'), k * 1.25, -.08, -.95).name = 'helice';
    if (n === 12 || n === 13) { peca(g, geo('Box', .08, .5, .08), m('#afbeca'), l * .55, -.55, .2, 0, 0, l * .2); peca(g, geo('Cylinder', .2, .2, .14, 10), m('#1a2a38'), l * .62, -.82, .2, 0, 0, Math.PI / 2); }
    if (n === 14) for (const k of [-1, 1]) peca(g, geo('Box', 1.1, .08, .5), m('#cf2626'), k * .5, .38, 2.2, 0, 0, k * .7);
    return g;
  }
  // Centro de cada peça, para ela girar no meio do anel
  const CENTRO = [[0, .7], [0, -1.55], [0, -.85], [0, .1], [-1.5, 0], [1.5, 0], [-2.3, .5], [2.3, .5], [0, .3], [-1.25, -.35], [1.25, -.35], [0, -.95], [-.6, .2], [.6, .2], [0, 2.2]];
  function criarAviao(ouro) { const a = new T.Group(); PECAS.forEach((_, n) => a.add(criarParte(n, ouro))); return a; }
  const girarHelices = (a, v) => a.children[11].children.forEach((h) => { if (h.name === 'helice') h.rotation.z += v; });
  function criarInimigo(tipo) {
    const g = new T.Group();
    if (tipo === 'bug') {
      peca(g, geo('Sphere', .55, 8, 6), mat('#8a3fc4'));
      peca(g, geo('Sphere', .32, 8, 6), mat('#2a1640'), 0, .05, .55);
      for (const l of [-1, 1]) { for (const z of [-.3, 0, .3]) peca(g, geo('Box', .6, .07, .07), mat('#c9a3ea'), l * .65, -.1, z, 0, 0, l * -.4); peca(g, geo('Sphere', .09, 6, 5), mat('#ffd15c', 1), l * .15, .2, .8); }
    } else if (tipo === 'zig') {
      peca(g, geo('Octahedron', .6), mat('#e08a1e')); peca(g, geo('Torus', .85, .09, 6, 14), mat('#ffd15c'), 0, 0, 0, Math.PI / 2);
    } else if (tipo === 'atirador') {
      peca(g, geo('Box', 1.3, .7, 1.1), mat('#4b6275')); peca(g, geo('Cylinder', .16, .16, .9, 8), mat('#1a2a38'), 0, 0, .8, Math.PI / 2); peca(g, geo('Box', .9, .14, .1), mat('#ff8479', 1), 0, .2, .57);
    } else {
      peca(g, geo('Cone', .5, 1.7, 5), mat('#d43b6a'), 0, 0, 0, Math.PI / 2); peca(g, geo('Box', 1.8, .08, .5), mat('#7a1d3c'), 0, 0, -.4);
    }
    return g;
  }
  function criarChefe(n) {
    const g = new T.Group(), L = mat('#ffd15c', 1), E = mat('#1a2a38');
    if (n === 0) { peca(g, geo('Box', 5, 1, 3.4), E); for (let i = -2; i <= 2; i++) for (const z of [-2, 2]) peca(g, geo('Box', .3, .3, .8), mat('#d9b25a'), i, -.2, z); peca(g, geo('Octahedron', 1), L, 0, 1.1, 0).name = 'gira'; }
    if (n === 1) { peca(g, geo('Box', 4.6, .9, 2.4), mat('#35506a')); for (const x of [-1.8, 0, 1.8]) peca(g, geo('Cylinder', .1, .1, 2.6, 6), mat('#afbeca'), x, 1.5, -.8); peca(g, geo('Torus', 2.6, .14, 6, 24), mat('#ff8479', 1), 0, .2, 0, Math.PI / 2).name = 'gira'; for (let i = -3; i <= 3; i++) peca(g, geo('Box', .3, .2, .1), i % 2 ? L : mat('#ff8479', 1), i * .55, 0, 1.22); }
    if (n === 2) { for (const x of [-1.7, 0, 1.7]) { peca(g, geo('Box', 1.5, 3.2, 1.8), E, x, .6, 0); for (let j = 0; j < 5; j++) peca(g, geo('Box', 1.1, .12, .1), j % 2 ? L : mat('#ff8479', 1), x, -.5 + j * .55, .92); } peca(g, geo('Torus', 3.3, .12, 6, 24), L, 0, .6, 0, 1.2).name = 'gira'; }
    if (n === 3) { for (const [x, y, r] of [[-2, 0, 1.3], [0, .5, 1.8], [2, 0, 1.4], [.9, -.4, 1.3], [-1, -.4, 1.3]]) peca(g, geo('Icosahedron', r, 1), mat('#5a6377'), x, y, 0); for (const x of [-1.5, .2, 1.8]) peca(g, geo('Cone', .3, 1.8, 4), L, x, -1.2, 1.2, 1.9); }
    if (n === 4) { peca(g, geo('Box', 4.4, 3, 1.6), mat('#a11d2f')); peca(g, geo('Torus', 1.35, .32, 8, 18), mat('#afbeca'), 0, 1.6, 0); peca(g, geo('Cylinder', .5, .5, .3, 12), E, 0, .3, .85, Math.PI / 2); peca(g, geo('Box', .35, 1, .3), E, 0, -.4, .85); peca(g, geo('Torus', 3.6, .15, 6, 28), mat('#ff8479', 1), 0, 0, 0, 1.2).name = 'gira'; }
    return g;
  }

  // Cenário que passa por baixo do avião
  const chao = peca(cena, geo('Plane', 240, 240), new T.MeshStandardMaterial({ roughness: 1 }), 0, -8, -40, -Math.PI / 2);
  let cenario = [];
  function enfeite(tipo) {
    const g = new T.Group(), r = Math.random, um = (l) => l[Math.floor(r() * l.length)];
    if (tipo === 'placa') {
      if (r() < .5) { const w = 2 + r() * 3; peca(g, geo('Box', 1, 1, 1), mat('#14201f'), 0, .5, 0).scale.set(w, .9, w * .7); for (const l of [-1, 1]) peca(g, geo('Box', 1, 1, 1), mat('#d9b25a'), l * w * .55, .2, 0).scale.set(.3, .2, w * .6); }
      else { peca(g, geo('Box', .22, .05, 14), mat('#2f8f6f'), 0, .05, 0); peca(g, geo('Cylinder', .5, .5, 1.6, 10), mat(um(['#35506a', '#cf2626', '#d9b25a'])), 0, .8, 5); }
    } else if (tipo === 'cidade') {
      const h = 1.5 + r() * 4.5, w = 1.8 + r() * 1.5; peca(g, geo('Box', 1, 1, 1), mat(um(['#2a3d55', '#35506a', '#24344a'])), 0, h / 2, 0).scale.set(w, h, w);
      for (let i = 0; i < 4; i++) peca(g, geo('Box', .35, .3, .1), mat('#ffd9a0', 1), (r() - .5) * w * .7, .6 + r() * (h - 1), w / 2 + .03);
    } else if (tipo === 'nuvens') {
      for (let i = 0; i < 4; i++) peca(g, geo('Icosahedron', 1, 1), mat('#f4f8fb'), (i - 1.5) * 1.3, r(), r()).scale.setScalar(1 + r());
    } else if (tipo === 'ilhas') {
      const h = 2 + r() * 3.5; peca(g, geo('Cylinder', 1, 1, .3, 9), mat('#e0bd85'), 0, .1, 0).scale.set(h, 1, h); peca(g, geo('Cone', 1, 1, 7), mat(um(['#2f6b4d', '#3d7d57', '#28573f'])), 0, h / 2, 0).scale.set(h * .8, h, h * .8);
    } else {
      const h = 1 + r() * 4; peca(g, geo('Box', 1.4, 1, 1.4), mat('#1f2a55'), 0, h / 2, 0).scale.y = h; peca(g, geo('Box', 1.5, .12, 1.5), mat(um(['#ff8479', '#7fc8ff']), 1), 0, h, 0); peca(g, geo('Box', .08, .05, 16), mat('#3b4a8c', 1), 2, .05, 0);
    }
    return g;
  }
  function montarCenario(n) {
    const f = FASES[n]; cenario.forEach((o) => cena.remove(o));
    cena.background.set(f.ceu); cena.fog.color.set(f.ceu); chao.material.color.set(f.chao);
    cenario = Array.from({ length: 64 }, (_, i) => { const o = enfeite(f.cenario); o.position.set((Math.random() - .5) * 74, -8, 15 - i * 1.9); cena.add(o); return o; });
  }

  // Estado
  const aviao = criarAviao(); cena.add(aviao);
  const onda = peca(cena, geo('Torus', 1, .06, 6, 48), mat('#ff8479', 1), 0, 0, 0, Math.PI / 2); onda.visible = false;
  const trofeu = new T.Group(), miniatura = criarAviao('#e9b949'); trofeu.visible = false; cena.add(trofeu); trofeu.add(miniatura);
  peca(trofeu, geo('Cylinder', .1, .1, 1.5, 8), mat('#e9b949'), 0, -1, 0); peca(trofeu, geo('Cylinder', 1, 1.3, .7, 8), mat('#5a3422'), 0, -2, 0); peca(trofeu, geo('Box', 1, .3, .1), mat('#e9b949'), 0, -2, 1.16);
  let item = null, recolhidas = 0, aparicoes = 0, montagem = 0, tempoAviso = 0;
  let estado = 'inicio', fase = 0, vidas, pontos = 0, pontosFase = 0, t, nasce, recarga, missil, invulneravel, carga, chefe, limite = 9, fundo = 3, tempoOnda = 0;
  let inimigos = [], tiros = [], tirosInimigos = [], cacos = [], teclas = {}, destino = null, atirando = false;
  const tirar = (lista, i) => { cena.remove(lista[i].m); lista.splice(i, 1); };
  const limpar = () => { for (const l of [inimigos, tiros, tirosInimigos, cacos]) while (l.length) tirar(l, 0); if (chefe) cena.remove(chefe.m); chefe = null; if (item) cena.remove(item); item = null; };

  // Som
  let audio, som = true;
  function bip(f1, f2, dur, vol = .05, tipo = 'square') {
    if (!som || !audio) return;
    const o = audio.createOscillator(), g = audio.createGain(), a = audio.currentTime;
    o.type = tipo; o.frequency.setValueAtTime(f1, a); o.frequency.exponentialRampToValueAtTime(f2, a + dur);
    g.gain.setValueAtTime(vol, a); g.gain.exponentialRampToValueAtTime(.0001, a + dur); o.connect(g).connect(audio.destination); o.start(); o.stop(a + dur);
  }

  function placar() {
    $('#fase').textContent = `Fase ${fase + 1}: ${FASES[fase].nome}`;
    $('#dados').textContent = `Vidas: ${vidas}\nPeças: ${fase * POR_FASE + recolhidas} de ${PECAS.length}\nPontos: ${pontos}`;
    const b = $('#firewall'); b.hidden = fase < 4; b.disabled = carga < CARGA;
    b.textContent = carga < CARGA ? `Firewall ${Math.round(carga / CARGA * 100)}%` : 'Usar firewall (X)';
  }
  function explodir(p, cor, n = 9) {
    for (let i = 0; i < n; i++) { const m = peca(cena, geo('Tetrahedron', .24), mat(cor, 1), p.x, p.y, p.z); cacos.push({ m, v: [(Math.random() - .5) * 13, (Math.random() - .5) * 13, (Math.random() - .5) * 13], t: .6 }); }
  }
  function atirar(x, vx, dano = 1) { tiros.push({ m: peca(cena, geo('Box', .13, .13, .95), mat('#fff0b8', 1), x, 0, aviao.position.z - 1.8), vx, dano }); }
  function tiroInimigo(p, vx, vz) { tirosInimigos.push({ m: peca(cena, geo('Sphere', .24, 8, 6), mat('#ff5a4d', 1), p.x, 0, p.z + 1), vx, vz }); }
  function mirarNoAviao(p, vel, desvio = 0) { const a = Math.atan2(aviao.position.x - p.x, aviao.position.z - p.z) + desvio; tiroInimigo(p, Math.sin(a) * vel, Math.cos(a) * vel); }
  function dano() {
    if (invulneravel > 0) return;
    vidas--; invulneravel = 1.8; explodir(aviao.position, '#ff8479', 12); bip(220, 50, .4, .1, 'sawtooth'); placar();
    if (vidas <= 0) { estado = 'perdeu'; mostrar('#derrota'); }
  }
  function abater(i) {
    const e = inimigos[i]; explodir(e.m.position, '#ffd15c'); bip(320, 70, .16); pontos += e.pontos; if (fase >= 4) carga = Math.min(CARGA, carga + 1); tirar(inimigos, i); placar();
  }
  function ferir(e, n) { e.vida -= n; e.m.scale.setScalar(1.15); }
  function usarFirewall() {
    if (estado !== 'jogo' || fase < 4 || carga < CARGA) return;
    carga = 0; tempoOnda = .7; onda.visible = true; onda.position.copy(aviao.position); bip(90, 900, .5, .1, 'sawtooth');
    for (let i = inimigos.length; i--;) abater(i);
    while (tirosInimigos.length) tirar(tirosInimigos, 0);
    if (chefe) ferir(chefe, 35); carga = 0; placar();
  }

  function nascer() {
    const tipos = ['bug', 'bug', 'zig', 'atirador', 'cacador'].slice(0, 2 + Math.min(3, fase + (t > 12 ? 1 : 0)));
    const tipo = tipos[Math.floor(Math.random() * tipos.length)], x = (Math.random() * 2 - 1) * limite;
    const quantos = tipo === 'bug' && Math.random() < .5 ? 3 : 1;
    for (let i = 0; i < quantos; i++) {
      const m = criarInimigo(tipo); m.position.set(Math.max(-limite, Math.min(limite, x + (i - (quantos - 1) / 2) * 2)), 0, -48 - i * 1.5); cena.add(m);
      inimigos.push({ m, tipo, x0: m.position.x, t: Math.random() * 6, vida: tipo === 'atirador' ? 3 + fase : 1 + Math.floor(fase / 2), pontos: tipo === 'atirador' ? 30 : 10, tiro: 1 });
    }
  }

  function atualizar(dt) {
    t += dt; invulneravel -= dt; recarga -= dt; missil -= dt;
    // Avião
    const p = aviao.position, dx = (teclas.dir ? 1 : 0) - (teclas.esq ? 1 : 0), dz = (teclas.baixo ? 1 : 0) - (teclas.cima ? 1 : 0);
    let vx = dx * 13, vz = dz * 11;
    if (dx || dz) destino = null; else if (destino) { vx = Math.max(-22, Math.min(22, (destino.x - p.x) * 10)); vz = Math.max(-22, Math.min(22, (destino.z - p.z) * 10)); }
    p.x = Math.max(-limite, Math.min(limite, p.x + vx * dt)); p.z = Math.max(-9, Math.min(fundo, p.z + vz * dt));
    aviao.rotation.z += (-vx * .045 - aviao.rotation.z) * Math.min(1, dt * 9);
    aviao.visible = invulneravel <= 0 || Math.floor(invulneravel * 12) % 2 === 0;
    girarHelices(aviao, dt * 38);
    if ((atirando || teclas.tiro) && recarga <= 0) {
      recarga = .15; bip(900, 420, .06, .018);
      if (fase >= 1) { atirar(p.x - .45, 0); atirar(p.x + .45, 0); } else atirar(p.x, 0);
      if (fase >= 2) { atirar(p.x - .8, -8, .6); atirar(p.x + .8, 8, .6); }
    }
    if (fase >= 3 && missil <= 0 && (inimigos.length || chefe)) {
      missil = 1.3; for (const l of [-1, 1]) tiros.push({ m: peca(cena, geo('Cone', .2, .9, 6), mat('#7fe0b0', 1), p.x + l * 1.6, 0, p.z, -Math.PI / 2), vx: l * 7, dano: 3, guia: true });
    }
    // Tiros do avião
    for (let i = tiros.length; i--;) {
      const s = tiros[i], q = s.m.position;
      if (s.guia) {
        let alvo = chefe?.m.position, perto = alvo ? 999 : Infinity;
        inimigos.forEach((e) => { const d = Math.hypot(e.m.position.x - q.x, e.m.position.z - q.z); if (e.m.position.z < q.z && d < perto) { perto = d; alvo = e.m.position; } });
        if (alvo) s.vx += Math.max(-60 * dt, Math.min(60 * dt, (alvo.x - q.x) * 6 - s.vx));
      }
      q.x += s.vx * dt; q.z -= (s.guia ? 24 : 40) * dt;
      let acabou = q.z < -52;
      for (let j = inimigos.length; !acabou && j--;) { const e = inimigos[j].m.position; if (Math.abs(e.x - q.x) < 1.05 && Math.abs(e.z - q.z) < 1.15) { acabou = true; ferir(inimigos[j], s.dano); if (inimigos[j].vida <= 0) abater(j); } }
      if (!acabou && chefe && Math.abs(chefe.m.position.x - q.x) < 3 && Math.abs(chefe.m.position.z - q.z) < 1.8) { acabou = true; ferir(chefe, s.dano); pontos += 1; }
      if (acabou) tirar(tiros, i);
    }
    // Inimigos
    if (t < DURACAO) { nasce -= dt; if (nasce <= 0) { nasce = 1.25 - fase * .14; nascer(); } }
    else if (!chefe && !inimigos.length) {
      const m = criarChefe(fase); m.position.set(0, 0, -55); cena.add(m); chefe = { m, vida: FASES[fase].vida, t: 0, tiro: 2 };
      $('#chefe-nome').textContent = FASES[fase].chefe; $('#chefe').hidden = false; bip(110, 70, .7, .09, 'sawtooth');
    }
    for (let i = inimigos.length; i--;) {
      const e = inimigos[i], q = e.m.position; e.t += dt; e.m.scale.setScalar(Math.max(1, e.m.scale.x - dt * 2));
      const v = 12 + fase * 1.3;
      if (e.tipo === 'zig') { q.x = Math.max(-limite, Math.min(limite, e.x0 + Math.sin(e.t * 2.4) * 3)); e.m.rotation.y += dt * 4; }
      if (e.tipo === 'cacador') q.x += Math.max(-5, Math.min(5, p.x - q.x)) * dt;
      if (e.tipo === 'atirador') { e.tiro -= dt; if (e.tiro <= 0 && q.z > -36 && q.z < -6) { e.tiro = 1.7; mirarNoAviao(q, 13); } }
      q.z += (e.tipo === 'atirador' ? v * .6 : e.tipo === 'cacador' ? v * 1.35 : v) * dt;
      if (Math.abs(q.x - p.x) < 1.35 && Math.abs(q.z - p.z) < 1.3) { dano(); explodir(q, '#ffd15c'); tirar(inimigos, i); }
      else if (q.z > 13) tirar(inimigos, i);
    }
    // Peças do troféu: se alguma escapar, o chefe da fase solta
    if (!item && aparicoes < POR_FASE && t > 4 + aparicoes * 6.5) {
      const n = fase * POR_FASE + aparicoes++; item = new T.Group(); const eixo = new T.Group(), parte = criarParte(n, '#e9b949'), pequena = [2, 6, 7, 9, 10, 12, 13].includes(n); parte.position.set(-CENTRO[n][0], n === 12 || n === 13 ? .6 : 0, -CENTRO[n][1]); eixo.add(parte); eixo.scale.setScalar(pequena ? 1.8 : 1.2); item.add(eixo); item.nome = PECAS[n];
      peca(item, geo('Torus', 1.9, .1, 6, 24), mat('#fff0b8', 1), 0, 0, 0, Math.PI / 2);
      item.position.set((Math.random() * 1.4 - .7) * limite, 0, -45); cena.add(item);
    }
    if (item) {
      item.position.z += 9 * dt; item.children[0].rotation.y += dt * 2;
      if (Math.hypot(item.position.x - p.x, item.position.z - p.z) < 2.5) { recolhidas++; $('#achou').textContent = `Peça recolhida: ${item.nome}`; $('#achou').hidden = false; tempoAviso = 1.7; explodir(item.position, '#ffd15c', 14); pontos += 100; bip(520, 1300, .35, .07); cena.remove(item); item = null; }
      else if (item.position.z > 13) { cena.remove(item); item = null; }
    }
    if (tempoAviso > 0) { tempoAviso -= dt; if (tempoAviso <= 0) $('#achou').hidden = true; }
    // Chefe
    if (chefe) {
      const q = chefe.m.position; chefe.t += dt; chefe.m.scale.setScalar(Math.max(1, chefe.m.scale.x - dt * 2));
      q.z += (-19 - q.z) * Math.min(1, dt * 1.4); q.x = Math.sin(chefe.t * (.7 + fase * .08)) * Math.max(1, limite - 2.5);
      chefe.m.children.forEach((g) => { if (g.name === 'gira') g.rotation.z += dt * 2.5; });
      chefe.tiro -= dt;
      if (chefe.tiro <= 0) { chefe.tiro = 1.7 - fase * .11; const lados = fase < 1 ? [0] : fase < 3 ? [-.28, 0, .28] : [-.5, -.25, 0, .25, .5]; lados.forEach((a) => mirarNoAviao(q, 12 + fase, a)); bip(200, 120, .12, .04); }
      $('#chefe-vida').value = Math.max(0, chefe.vida / FASES[fase].vida);
      if (chefe.vida <= 0) { explodir(q, '#ffd15c', 40); bip(260, 35, .9, .12, 'sawtooth'); cena.remove(chefe.m); chefe = null; pontos += 500; concluir(); }
    }
    for (let i = tirosInimigos.length; i--;) {
      const s = tirosInimigos[i], q = s.m.position; q.x += s.vx * dt; q.z += s.vz * dt;
      if (Math.abs(q.x - p.x) < .75 && Math.abs(q.z - p.z) < 1.1) { dano(); tirar(tirosInimigos, i); } else if (q.z > 13 || Math.abs(q.x) > 30 || q.z < -60) tirar(tirosInimigos, i);
    }
    if (estado === 'jogo') placar();
  }
  function ambiente(dt) {
    for (const o of cenario) { o.position.z += 13 * dt; if (o.position.z > 18) { o.position.z -= 122; o.position.x = (Math.random() - .5) * 74; } }
    for (let i = cacos.length; i--;) { const k = cacos[i]; k.t -= dt; k.m.position.x += k.v[0] * dt; k.m.position.y += k.v[1] * dt; k.m.position.z += k.v[2] * dt; k.m.rotation.x += dt * 9; k.m.scale.setScalar(Math.max(.01, k.t / .6)); if (k.t <= 0) tirar(cacos, i); }
    if (tempoOnda > 0) { tempoOnda -= dt; onda.scale.setScalar(1 + (.7 - tempoOnda) * 60); if (tempoOnda <= 0) onda.visible = false; }
    if (trofeu.visible) {
      montagem += dt; trofeu.rotation.y += dt * .6; girarHelices(miniatura, dt * 5);
      miniatura.children.forEach((g, n) => { const k = Math.min(1, Math.max(0, (montagem - .3 - n * .28) / .7)), f = (1 - k) ** 3; g.position.set(CENTRO[n][0] * 3 * f, 5 * f, CENTRO[n][1] * 2 * f); g.visible = k > 0; });
    }
    camera.position.x += (aviao.position.x * .18 - camera.position.x) * Math.min(1, dt * 4);
  }

  // Telas e fluxo
  const TELAS = ['#inicio', '#poder', '#derrota', '#vitoria', '#descanso'];
  function mostrar(id) {
    TELAS.forEach((x) => { $(x).hidden = x !== id; }); palco.classList.toggle('voando', !id);
    $('#placar').hidden = !!id; if (id) { teclas = {}; atirando = false; $('#chefe').hidden = $('#achou').hidden = true; $('#firewall').hidden = true; if (id === '#derrota') $('#derrota-texto').textContent = `Você chegou à fase ${fase + 1} com ${pontos} pontos. Seus poderes e as peças das fases vencidas continuam com você.`; $(id).querySelector('h1, h2').focus({ preventScroll: true }); }
    else { tela.focus({ preventScroll: true }); $('#chefe').hidden = !chefe; }
  }
  function guardar(n) { try { localStorage.setItem('missao-fase', n); } catch { /* sem armazenamento: segue o jogo */ } }
  function comecarFase(n, novasVidas) {
    limpar(); fase = n; t = 0; nasce = 1.2; recarga = missil = 0; invulneravel = 1.5; carga = 0; if (novasVidas) vidas = novasVidas;
    pontosFase = pontos; recolhidas = aparicoes = 0; trofeu.visible = false; destino = null; aviao.visible = true; aviao.position.set(0, 0, fundo - 1); montarCenario(n); estado = 'jogo'; mostrar(null); placar();
  }
  function concluir() {
    while (inimigos.length) tirar(inimigos, 0); while (tirosInimigos.length) tirar(tirosInimigos, 0);
    const escaparam = POR_FASE - recolhidas; recolhidas = POR_FASE; if (item) cena.remove(item); item = null;
    if (fase === FASES.length - 1) { limpar(); aviao.visible = false; trofeu.visible = true; montagem = 0; cenario.forEach((o) => cena.remove(o)); cenario = []; estado = 'venceu'; guardar(0); $('#vitoria-texto').textContent = `Você juntou as 15 peças e montou o troféu, com ${pontos} pontos. Agora que conhece minha rota, que tal conversar?`; mostrar('#vitoria'); return; }
    estado = 'poder'; guardar(fase + 1); const f = FASES[fase], prox = FASES[fase + 1];
    $('#poder-nome').textContent = `Novo poder: ${f.poder}`; $('#poder-texto').textContent = f.efeito;
    $('#poder-peca').textContent = `Peças garantidas: ${PECAS.slice(fase * POR_FASE, (fase + 1) * POR_FASE).join(', ')}.${escaparam ? ' O chefe soltou as que escaparam.' : ''}`; $('#poder-proxima').textContent = `Próxima fase: ${prox.nome}. ${prox.texto}`; mostrar('#poder');
  }
  function pausar() { if (estado === 'jogo') { estado = 'pausa'; mostrar('#descanso'); } }
  function ligarAudio() { try { audio ??= new AudioContext(); audio.resume(); } catch { audio = null; } }

  let antes = performance.now();
  function quadro(agora) {
    requestAnimationFrame(quadro);
    const dt = Math.min(.04, (agora - antes) / 1000); antes = agora;
    if (document.hidden || estado === 'pausa') return;
    if (estado === 'jogo') atualizar(dt);
    if (estado !== 'inicio' || !matchMedia('(prefers-reduced-motion: reduce)').matches) ambiente(dt);
    desenhista.render(cena, camera);
  }
  function posicionarTrofeu(retrato) { trofeu.position.set(retrato ? 0 : 6, 0, retrato ? -19 : -2); trofeu.scale.setScalar(retrato ? 2.7 : 2.1); }
  function medir() {
    const w = tela.clientWidth, h = tela.clientHeight; if (!w || !h) return;
    desenhista.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); desenhista.setSize(w, h, false);
    camera.aspect = w / h; const retrato = w < h; camera.position.y = retrato ? 21 : 15; camera.position.z = retrato ? 17 : 16; camera.fov = retrato ? 58 : 50;
    camera.lookAt(camera.position.x, 0, retrato ? -8 : -9); camera.updateProjectionMatrix();
    fundo = retrato ? 5 : 2.6; posicionarTrofeu(retrato);
    limite = Math.min(10, Math.max(3.2, Math.hypot(camera.position.y, camera.position.z - 3) * Math.tan(camera.fov * Math.PI / 360) * camera.aspect - 1.8));
    desenhista.render(cena, camera);
  }

  const TECLA = { ArrowUp: 'cima', w: 'cima', ArrowDown: 'baixo', s: 'baixo', ArrowLeft: 'esq', a: 'esq', ArrowRight: 'dir', d: 'dir', ' ': 'tiro' };
  const qual = (e) => TECLA[e.key] || TECLA[e.key.toLowerCase()];
  addEventListener('keydown', (e) => {
    if (estado !== 'jogo') return;
    if (e.key === 'Escape') return pausar();
    if (e.key.toLowerCase() === 'x') return usarFirewall();
    if (qual(e) && !(e.key === ' ' && e.target.tagName === 'BUTTON')) { teclas[qual(e)] = true; e.preventDefault(); }
  });
  addEventListener('keyup', (e) => { if (qual(e)) teclas[qual(e)] = false; });
  // Mouse: mova para pilotar e segure para atirar. Toque: arraste, o avião atira sozinho.
  let toque = null;
  tela.addEventListener('pointerdown', (e) => { if (estado !== 'jogo') return; atirando = true; if (e.pointerType !== 'mouse') toque = { id: e.pointerId, x: e.clientX, y: e.clientY, ax: aviao.position.x, az: aviao.position.z }; });
  tela.addEventListener('pointermove', (e) => {
    if (estado !== 'jogo') return; const r = tela.getBoundingClientRect();
    if (e.pointerType === 'mouse') destino = { x: ((e.clientX - r.left) / r.width * 2 - 1) * (limite + 1.8), z: -9 + Math.max(0, (e.clientY - r.top) / r.height - .35) / .55 * 15 };
    else if (toque?.id === e.pointerId) destino = { x: toque.ax + (e.clientX - toque.x) / r.width * limite * 2.8, z: toque.az + (e.clientY - toque.y) / r.height * 30 };
  });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { atirando = false; toque = null; });

  $('#comecar').onclick = () => { ligarAudio(); pontos = 0; comecarFase(0, VIDAS); };
  $('#continuar').onclick = () => { ligarAudio(); pontos = 0; comecarFase(salva, VIDAS); };
  $('#proxima').onclick = () => comecarFase(fase + 1, VIDAS);
  $('#tentar').onclick = () => { pontos = pontosFase; comecarFase(fase, VIDAS); };
  $('#repetir').onclick = () => { pontos = 0; comecarFase(0, VIDAS); };
  $('#voltar').onclick = () => { estado = 'jogo'; antes = performance.now(); mostrar(null); placar(); };
  $('#pausa').onclick = pausar; $('#firewall').onclick = usarFirewall;
  $('#som').onclick = (e) => { som = !som; e.currentTarget.textContent = som ? 'Som ligado' : 'Som desligado'; };
  document.addEventListener('visibilitychange', () => { if (document.hidden) pausar(); }); addEventListener('blur', pausar);

  let salva = 0; try { salva = Math.min(4, Math.max(0, Math.floor(+localStorage.getItem('missao-fase')) || 0)); } catch { /* começa do zero */ }
  if (salva) { $('#continuar').hidden = false; $('#continuar').textContent = `Continuar da fase ${salva + 1}`; }
  montarCenario(0); aviao.position.set(limite > 6 ? 5 : 1.5, 0, limite > 6 ? 0 : 5);
  new ResizeObserver(medir).observe(tela); medir(); requestAnimationFrame(quadro);
})();
