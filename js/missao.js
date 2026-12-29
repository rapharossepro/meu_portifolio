// Missão 3D: jogo de tiro com 5 fases. Usa js/vendor/three.min.js
(() => {
  const $ = (id) => document.querySelector(id);
  const palco = $('#missao'), tela = palco.querySelector('canvas');
  const T = THREE;

  // Textos, cores e dificuldade: mude aqui. "historia" é o que abre por completo quando a fase é vencida
  const FASES = [
    { nome: 'Infraestrutura', texto: 'Aos 14 anos, meu PlayStation quebrou. Achei um ferro de solda nas coisas do meu avô e resolvi consertar sozinho.', chefe: 'Curto-circuito', modelo: 0, vida: 80,
      arma: 'Tiro simples', aviao: 'r21', ceu: '#16212e', chao: '#3a4654', cenario: 'datacenter', historia: [
        ['Onde tudo começou', 'Consertei meu PlayStation com um ferro de solda. Desde então, quero entender como as coisas funcionam por dentro.'],
        ['Engenharia de Telecomunicações, CEFET-RJ', 'De 2013 a 2016, aprendi na prática sobre componentes eletrônicos e hardware. Não concluí o curso, mas essa base me acompanha até hoje.'],
        ['Eletrônica, FAETEC Henrique Lage', 'De 2017 a 2018, ampliei a formação para programação, redes, controle e automação.']] },
    { nome: 'AWS', texto: 'Em 2025, entrei na Escola da Nuvem para estudar computação em nuvem. Saí certificado e voltei para ensinar.', chefe: 'Servidor sobrecarregado', modelo: 2, vida: 170,
      arma: 'Tiro duplo', aviao: 'r29', ceu: '#8fbbdc', chao: '#3f78a6', cenario: 'nuvens', historia: [
        ['AWS Certified Cloud Practitioner', 'Estudei computação em nuvem na Escola da Nuvem e conquistei a certificação em 2025.'],
        ['Mentor voluntário', 'Voltei para acompanhar 3 turmas em conceitos de nuvem, laboratórios práticos e simulados para a prova oficial.'],
        ['8 alunos aprovados', 'É o resultado da mentoria na certificação da AWS.']] },
    { nome: 'DevOps', texto: 'Programar, automatizar e colocar para rodar: é aqui que meus projetos em Python entram.', chefe: 'Deploy de sexta-feira', modelo: 3, vida: 260,
      arma: 'Tiro em leque', aviao: 'r16', ceu: '#c98a6a', chao: '#4a4d52', cenario: 'porto', historia: [
        ['Bootcamp DevOps, Escola Atlântico Avanti', 'Aprendi a usar Docker, Terraform e Ansible.'],
        ['Bolsa Futuro Digital, Softex Pernambuco', 'Formação em desenvolvimento backend com Python, em 2025.'],
        ['Automação de dados financeiros', 'Projeto em Python que coleta dados de ações e gera relatórios com gráficos e exportação para Excel.', 'https://github.com/rapharossepro/finance_data_automation', 'Ver o código no GitHub'],
        ['SIDIAX', 'Sistema em desenvolvimento, com Python, inteligência artificial e AWS, para ajudar na busca de pessoas desaparecidas.', 'projetos.html', 'Ver nos projetos']] },
    { nome: 'Redes', texto: 'Durante a FAETEC, fui trabalhar na TI da Secretaria de Educação de Maricá.', chefe: 'Rede fora do ar', modelo: 1, vida: 350,
      arma: 'Mísseis teleguiados', aviao: 'r22', ceu: '#131d33', chao: '#2a3340', cenario: 'cidade', historia: [
        ['TI da Secretaria de Educação de Maricá', 'De 2017 a 2021, cuidei de computadores, redes e impressoras.'],
        ['Suporte de primeiro e segundo nível', 'Atendi usuários de Windows e Linux e trabalhei com Active Directory, VMware e Grafana.']] },
    { nome: 'Cibersegurança', texto: 'O próximo destino, junto com DevSecOps. Já montei hardware, cuidei de redes e estudei nuvem.', chefe: 'Ransomware', modelo: 4, vida: 500,
      arma: 'Firewall: aperte X ou toque no botão quando carregar', aviao: 'rmax', ceu: '#0b0f1f', chao: '#1b2230', cenario: 'base', historia: [
        ['Hoje', 'Sou projetista trainee de sistemas aeronáuticos na DESAER e diretor de processos da MCM Techno, cooperativa que fundei.'],
        ['Para onde vou', 'Estou direcionando minha carreira para cibersegurança e DevSecOps, com interesse especial em infraestrutura. Agora quero aprender a proteger tudo o que já montei.', 'contato.html', 'Falar comigo']] },
  ];
  const AVIOES = { r21: 'R-21, inspirado nos MiG de asa delta', r29: 'R-29, inspirado nos MiG de dois motores', r16: 'R-16, inspirado nos caças leves de um motor', r22: 'R-22, inspirado no F-22', rmax: 'R-Max', r2: 'R-2, bombardeiro stealth' };
  // Três peças por fase, na ordem em que aparecem. Juntas, formam o troféu
  const PECAS = ['Fuselagem', 'Bico', 'Cabine', 'Entradas de ar', 'Asa esquerda', 'Asa direita', 'Canard esquerdo', 'Canard direito', 'Elevons',
    'Motor esquerdo', 'Motor direito', 'Bocais de escape', 'Míssil esquerdo', 'Míssil direito', 'Derivas'];
  const POR_FASE = 3;
  // Segundos de voo antes do chefe, vidas e abates para carregar o firewall
  const DURACAO = 65, VIDAS = 5, CARGA = 12;

  let desenhista;
  try { desenhista = new T.WebGLRenderer({ canvas: tela, antialias: true }); }
  catch { $('#inicio-texto').textContent = 'Este navegador não conseguiu abrir gráficos 3D. Tente em outro navegador ou jogue o voo da página inicial.'; $('#missoes').hidden = true; return; }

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

  // Chapa fina de 4 cantos [x, z] vistos de cima (frente dentro, frente fora, trás fora, trás dentro), com o nariz para -z
  function chapa(nome, esp, cantos) {
    if (geos[nome]) return geos[nome];
    const c = cantos[0][0] > cantos[2][0] ? [cantos[1], cantos[0], cantos[3], cantos[2]] : cantos, g = new T.BoxGeometry(1, esp, 1), v = g.attributes.position;
    for (let i = 0; i < v.count; i++) { const [x, z] = c[v.getZ(i) < 0 ? (v.getX(i) < 0 ? 0 : 1) : (v.getX(i) < 0 ? 3 : 2)]; v.setX(i, x); v.setZ(i, z); }
    g.computeVertexNormals(); g.computeBoundingSphere(); return geos[nome] = g;
  }
  // R-Max: caça de desenho próprio, montado com as mesmas peças que o jogador recolhe
  function criarParte(n, ouro) {
    const g = new T.Group(), m = (cor) => mat(ouro || cor), l = [4, 6, 9, 12].includes(n) ? -1 : 1;
    const CASCO = '#b4bcc3', ESCURO = '#7d8790', DETALHE = '#14181c';
    const lado = (k, nome, esp, pontos) => chapa(nome + k, esp, pontos.map(([x, z]) => [x * k, z]));
    if (n === 0) { peca(g, geo('Cylinder', .36, .5, 2.6, 8), m(CASCO), 0, 0, .25, -Math.PI / 2).scale.z = .75; peca(g, geo('Box', .16, .16, 1.9), m(DETALHE), 0, .36, .65); }
    if (n === 1) { peca(g, geo('Cone', .36, 1.5, 8), m(CASCO), 0, 0, -1.8, -Math.PI / 2).scale.z = .75; peca(g, geo('Cylinder', .025, .025, .5, 5), m(ESCURO), 0, 0, -2.75, Math.PI / 2); }
    if (n === 2) peca(g, geo('Sphere', .26, 10, 8), mat('#1d2329'), 0, .26, -.75).scale.set(.9, .9, 2.2);
    if (n === 3) for (const k of [-1, 1]) peca(g, geo('Box', .36, .42, 1.3), m(ESCURO), k * .5, -.06, 0, 0, k * -.08);
    if (n === 4 || n === 5) { peca(g, lado(l, 'asa', .1, [[.4, -.55], [2.35, 1.15], [2.35, 1.5], [.4, 1.5]]), m(CASCO), 0, .02, 0); peca(g, lado(l, 'ponta', .12, [[1.95, .8], [2.35, 1.15], [2.35, 1.5], [1.95, 1.5]]), m(DETALHE), 0, .03, 0); }
    if (n === 6 || n === 7) peca(g, lado(l, 'canard', .07, [[.3, -1.25], [1.15, -.72], [1.15, -.52], [.3, -.65]]), m(DETALHE), 0, .14, 0);
    if (n === 8) for (const k of [-1, 1]) peca(g, geo('Box', 1.35, .08, .26), m(ESCURO), k * 1.2, -.03, 1.65);
    if (n === 9 || n === 10) peca(g, geo('Cylinder', .27, .3, 1.5, 8), m(ESCURO), l * .32, -.04, 1.35, -Math.PI / 2);
    if (n === 11) for (const k of [-1, 1]) { peca(g, geo('Cylinder', .28, .2, .35, 8), m('#2b3742'), k * .32, -.04, 2.25, -Math.PI / 2); if (!ouro) peca(g, geo('Cone', .17, 1, 8), mat('#ffb347', 1), k * .32, -.04, 2.9, Math.PI / 2).name = 'chama'; }
    if (n === 12 || n === 13) { peca(g, geo('Cylinder', .07, .07, 1.1, 6), m('#eef3f6'), l * 1.45, -.24, .6, Math.PI / 2); peca(g, geo('Cone', .07, .25, 6), m(DETALHE), l * 1.45, -.24, -.07, -Math.PI / 2); peca(g, geo('Box', .34, .03, .2), m(ESCURO), l * 1.45, -.24, 1.05); }
    if (n === 14) for (const k of [-1, 1]) peca(g, chapa('deriva', .07, [[0, 0], [.95, .75], [.95, 1.1], [0, 1.05]]), m(DETALHE), k * .5, .1, .9, 0, 0, k > 0 ? 1.2 : Math.PI - 1.2);
    return g;
  }
  // Centro de cada peça, para ela girar no meio do anel
  const CENTRO = [[0, .3], [0, -1.9], [0, -.75], [0, 0], [-1.3, .7], [1.3, .7], [-.7, -.85], [.7, -.85], [0, 1.65], [-.32, 1.35], [.32, 1.35], [0, 2.3], [-1.45, .5], [1.45, .5], [0, 1.45]];
  function criarAviao(ouro) { const a = new T.Group(); PECAS.forEach((_, n) => a.add(criarParte(n, ouro))); return a; }
  // Um avião por fase, mais o stealth de prêmio. Todos com desenho simplificado nosso
  function criarModelo(tipo) {
    if (tipo === 'rmax') return criarAviao();
    const g = new T.Group(), D90 = Math.PI / 2;
    const par = (nome, esp, cantos, cor, y = 0, rz = 0, x = 0) => { for (const k of [-1, 1]) peca(g, chapa(tipo + nome + k, esp, cantos.map(([a, z]) => [a * k, z])), mat(cor), k * x, y, 0, 0, 0, k * rz); };
    const deriva = (nome, cantos, cor, x, y, rz) => peca(g, chapa(tipo + nome, .08, cantos), mat(cor), x, y, 0, 0, 0, rz);
    const fogo = (x, y, z, r = .2) => { peca(g, geo('Cylinder', r * 1.45, r * 1.2, .4, 10), mat('#2b3742'), x, y, z - .15, -D90); peca(g, geo('Cone', r, 1.1, 8), mat('#ffb347', 1), x, y, z + .55, D90).name = 'chama'; };
    const cabine = (z, y, c, cor = '#1d3346') => peca(g, geo('Sphere', .24, 10, 8), mat(cor), 0, y, z).scale.set(.9, .9, c);
    if (tipo === 'r21') {
      const C = '#c0c7cd', V = '#14181c';
      peca(g, geo('Cylinder', .42, .44, 3.7, 12), mat(C), 0, 0, .1, -D90); peca(g, geo('Cylinder', .33, .42, .5, 12), mat(V), 0, 0, -2, -D90); peca(g, geo('Cone', .2, .7, 10), mat('#56697b'), 0, 0, -2.45, -D90);
      par('asa', .09, [[.35, -.7], [2, 1.15], [2, 1.35], [.35, 1.3]], C); par('faixa', .1, [[1.6, .7], [2, 1.15], [2, 1.35], [1.6, 1.34]], V, .02);
      par('cauda', .08, [[.35, 1.45], [1.15, 2.1], [1.15, 2.35], [.35, 2.1]], V); deriva('der', [[.3, .5], [1.45, 1.75], [1.45, 2.2], [.3, 2.05]], V, 0, 0, D90);
      peca(g, geo('Box', .26, .26, 2), mat(C), 0, .4, .5); cabine(-.95, .36, 1.8); fogo(0, 0, 2.15, .27);
    } else if (tipo === 'r29') {
      const C = '#a3adb6', E = '#7a858f';
      peca(g, geo('Cylinder', .26, .42, 2.4, 10), mat(C), 0, .08, -.7, -D90); peca(g, geo('Cone', .26, 1, 10), mat('#14181c'), 0, .08, -2.4, -D90);
      par('raiz', .14, [[.15, -1.6], [.75, -.3], [.75, 1.2], [.15, 1.2]], C, .1); par('asa', .1, [[.6, -.35], [2.3, .75], [2.3, 1.2], [.6, 1.15]], C, .04);
      par('ponta', .11, [[1.95, .52], [2.3, .75], [2.3, 1.2], [1.95, 1.19]], '#14181c', .05); par('cauda', .08, [[.65, 1.45], [1.6, 2.1], [1.6, 2.45], [.65, 2.15]], E);
      for (const k of [-1, 1]) { peca(g, geo('Box', .44, .42, 2.7), mat(E), k * .47, -.12, .75); fogo(k * .47, -.08, 2.2); deriva('der' + k, [[0, .9], [1.15, 1.6], [1.15, 2.05], [0, 1.9]], '#14181c', k * .66, .05, k > 0 ? D90 - .12 : D90 + .12); }
      cabine(-1.15, .36, 1.9);
    } else if (tipo === 'r16') {
      const C = '#b0b8bf', E = '#868f98';
      peca(g, geo('Cylinder', .3, .42, 3.2, 10), mat(C), 0, 0, .3, -D90); peca(g, geo('Cone', .3, 1.2, 10), mat('#14181c'), 0, 0, -1.9, -D90); peca(g, geo('Box', .5, .3, 1.5), mat(E), 0, -.38, -.1); peca(g, geo('Box', .4, .2, .06), mat('#1a2a38'), 0, -.38, -.87);
      par('raiz', .12, [[.15, -1.2], [.5, -.4], [.5, .8], [.15, .8]], E, .06); par('asa', .1, [[.35, -.35], [1.85, .65], [1.85, .95], [.35, 1]], C);
      par('cauda', .08, [[.35, 1.35], [1.1, 1.8], [1.1, 2.1], [.35, 2]], E); deriva('der', [[.25, .7], [1.4, 1.55], [1.4, 2.05], [.25, 1.95]], '#14181c', 0, 0, D90);
      for (const k of [-1, 1]) { peca(g, geo('Cylinder', .06, .06, 1.1, 6), mat('#14181c'), k * 1.9, 0, .6, D90); }
      cabine(-.95, .3, 2.1, '#1d2329'); fogo(0, 0, 2.05, .25);
    } else if (tipo === 'r22') {
      const C = '#98a2ab', E = '#737e88';
      par('nariz', .34, [[0, -2.7], [.02, -2.7], [.5, -1], [0, -1]], C); par('corpo', .46, [[0, -1], [.5, -1], [.85, -.3], [0, -.3]], C); par('dorso', .5, [[0, -.3], [.85, -.3], [.75, 1.9], [0, 1.9]], C);
      par('asa', .1, [[.75, -.5], [2.35, .85], [2.2, 1.25], [.75, 1.45]], E); par('cauda', .08, [[.7, 1.5], [1.55, 1.95], [1.45, 2.5], [.7, 2.3]], E);
      for (const k of [-1, 1]) { deriva('der' + k, [[0, .7], [1.15, 1.35], [1.15, 1.85], [0, 1.8]], '#14181c', k * .7, .15, k > 0 ? 1.1 : Math.PI - 1.1); peca(g, geo('Box', .5, .16, .4), mat('#2b3742'), k * .34, 0, 2.05); peca(g, geo('Cone', .17, 1, 4), mat('#8fd6ff', 1), k * .34, 0, 2.7, D90).name = 'chama'; }
      par('bico', .36, [[0, -2.2], [.17, -2.2], [.24, -1.95], [0, -1.95]], '#14181c'); par('ponta', .11, [[1.6, .22], [1.85, .43], [1.85, 1.3], [1.6, 1.33]], '#14181c'); cabine(-1.15, .2, 2.1, '#1d2329');
    } else {
      const C = '#6b757e', E = '#1b2025', B = '#7fc8ff';
      par('centro', .3, [[0, -1.7], [1.2, -.6], [1.2, .75], [0, 1.45]], C, .04); par('asa', .14, [[1.1, -.68], [3.3, 1.35], [2.9, 1.75], [1.1, .82]], C); par('dente', .12, [[.55, .9], [1.7, .9], [1.15, 1.6], [1.1, 1.6]], E);
      peca(g, geo('Sphere', .5, 12, 8), mat(E), 0, .16, -.2).scale.set(1, .6, 2.1); cabine(-.95, .32, 1.3, '#1d2329');
      for (const k of [-1, 1]) { peca(g, geo('Box', .5, .22, 1), mat(E), k * .8, .24, 0); peca(g, geo('Box', .42, .05, .3), mat(B, 1), k * .8, .26, .72); }
    }
    return g;
  }
  const piscarChamas = (a) => a.traverse((c) => { if (c.name === 'chama') c.scale.y = .7 + Math.random() * .6; });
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
  function criarChefe(fase) {
    const n = FASES[fase].modelo;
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
  const TRECHO = 12.2, TRECHOS = 10;
  // Cada trecho é um pedaço inteiro do lugar, com 12 m de comprimento, que se repete com variações
  function criarTrecho(tipo, i) {
    const g = new T.Group(), r = Math.random, um = (l) => l[Math.floor(r() * l.length)];
    const cx = (w, h, d, cor, x, y, z, brilho) => { const p = peca(g, geo('Box', 1, 1, 1), mat(cor, brilho), x, y + h / 2, z); p.scale.set(w, h, d); return p; };
    if (tipo === 'datacenter') {
      for (const x of [-31.5, -22.5, -13.5, -4.5, 4.5, 13.5, 22.5, 31.5]) {
        cx(3.6, 4.4, 10.4, '#1a222c', x, 0, 0); cx(.5, .15, 12.2, '#d9a92f', x - 1, 4.7, 0); cx(1.2, .12, 9.4, '#2d3946', x + .6, 4.4, 0);
        for (const y of [1.2, 2.3, 3.4]) cx(2.8, .14, .06, um(['#4fe08a', '#4fe08a', '#7fc8ff', '#ffb347']), x, y, 5.2, 1);
        if (Math.abs(x) < 25) { cx(.18, .04, 12.2, '#4fb4ea', x + 4.5, 0, 0, 1); for (const z of [-3, 3]) peca(g, geo('Cylinder', .5, .5, .12, 12), mat('#0e141b'), x + .6, 4.56, z); }
      }
      cx(72, .03, .08, '#4c5a69', 0, 0, 6.1);
    } else if (tipo === 'nuvens') {
      for (let n = 0; n < 8; n++) { const x = (r() - .5) * 76, z = (r() - .5) * 11, y = .3 + r() * 3, q = 1.3 + r() * 1.6; for (let k = 0; k < 4; k++) peca(g, geo('Icosahedron', 1, 2), mat(k % 2 ? '#f6f9fb' : '#e3ebf2'), x + (k - 1.5) * q, y + r() * .5, z + r() * q).scale.set(q * (1 + r() * .4), q * .6, q); }
      if (i % 3 === 0) { const x = um([-1, 1]) * (12 + r() * 16); peca(g, geo('Cone', 5, 5, 7), mat('#5c6b78'), x, 2.2, 0); peca(g, geo('Cone', 2.1, 2.1, 7), mat('#ffffff'), x, 3.75, 0); }
    } else if (tipo === 'porto') {
      const cores = ['#b5412f', '#2f6f9f', '#d08a2e', '#3f7d58', '#8a939b', '#7a3550'];
      for (const x of [-10.5, -7.5, -1.5, 1.5, 7.5, 10.5, 16.5, 19.5, 25.5, 28.5]) { const n = 1 + Math.floor(r() * 3); if (r() < .12) continue; for (let k = 0; k < n; k++) { cx(2.5, 1.5, 7.5, um(cores), x, k * 1.55, 0); } cx(2.1, .05, .1, '#e8e2d2', x, n * 1.55 - .02, 2.5); }
      for (const x of [-4.5, 4.5, 13.5]) cx(.15, .03, 6, '#f0c14a', x, 0, 0, 1);
      cx(30, .06, 12.3, '#1f5a73', -30, 0, 0); cx(1, .5, 12.2, '#9aa3a8', -14.6, 0, 0); cx(4 + r() * 4, .02, .12, '#7fb4c6', -19 - r() * 10, .08, r() * 5);
      if (i % 5 === 1) { cx(5.5, 1.6, 11.8, '#8a2f2a', -21.5, 0, 0); for (const z of [-3.2, .8]) for (const x of [-22.8, -20.2]) cx(2.3, 1.4, 3.6, um(cores), x, 1.6, z); cx(4.5, 3, 1.6, '#eef3f6', -21.5, 1.6, 4.4); }
      if (i % 5 === 3) { for (const x of [-14, -9]) for (const z of [-3, 3]) cx(.4, 5.6, .4, '#e0632e', x, 0, z); for (const z of [-3, 3]) cx(16, .4, .4, '#e0632e', -15, 5.5, z); cx(1.4, .7, 5.6, '#eef3f6', -19, 5, 0); }
    } else if (tipo === 'cidade') {
      cx(6, .04, 12.3, '#161c25', 0, 0, 0); for (const z of [-4, 0, 4]) cx(.18, .03, 1.9, '#e8e2d2', 0, .05, z); for (const l of [-1, 1]) cx(.6, .12, 12.2, '#56616e', l * 3.3, 0, 0);
      cx(80, .03, 2.2, '#161c25', 0, 0, -5);
      for (const x of [-34, -27, -20, -13, -7, 7, 13, 20, 27, 34]) {
        const h = 1.8 + r() * 3.6, w = 3.6 + r() * 1.6, d = 5 + r() * 2; cx(w, h, d, um(['#3a4a5e', '#4a5667', '#5a4d4a', '#33465c']), x, 0, 1.2);
        cx(1, .4, 1, '#8a939b', x + .7, h, .6); for (let k = 1; k * .95 < h - .3; k++) cx(w * (.4 + r() * .5), .28, .05, um(['#ffd9a0', '#ffe9c4', '#9ecbe8']), x, k * .95 - .3, 1.22 + d / 2, 1);
      }
      for (const l of [-1, 1]) { cx(.14, 3.4, .14, '#6d5a48', l * 4.1, 0, -3); cx(1.3, .1, .1, '#6d5a48', l * 4.1, 3.1, -3); for (const a of [-.5, .5]) cx(.04, .04, 12.2, '#0c1118', l * 4.1 + a, 3.2, 0); }
      if (i % 2 === 0) { const x = um([-10, 10, -16.6, 16.6]); for (const [a, b] of [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]]) cx(.1, 6, .1, '#d6dde2', x + a, 0, -2 + b); for (const y of [1.5, 3, 4.5, 6]) cx(1.1, .09, 1.1, y % 3 ? '#d6dde2' : '#cf3a2e', x, y, -2); peca(g, geo('Sphere', .2, 8, 6), mat('#ff4d40', 1), x, 6.4, -2); peca(g, geo('Cylinder', .6, .3, .25, 12), mat('#eef3f6'), x, 4, -1.3, Math.PI / 2); }
    } else {
      cx(9, .04, 12.3, '#0f141d', 0, 0, 0); for (const z of [-3, 3]) cx(.35, .03, 3, '#c9d3dc', 0, .05, z); for (const l of [-1, 1]) for (const z of [-4, 0, 4]) cx(.25, .15, .25, '#7fc8ff', l * 4.8, 0, z, 1);
      for (const l of [-1, 1]) {
        if (i % 2) { peca(g, geo('Cylinder', 3.2, 3.2, 9, 16), mat('#46525f'), l * 11, 0, 0, Math.PI / 2); cx(4, 2.1, .1, '#0c1118', l * 11, 0, 4.5); cx(3.6, .12, .12, '#ffd15c', l * 11, 2.2, 4.55, 1); }
        else { cx(5, 1.5, 5, '#3a4552', l * 11, 0, 0); peca(g, geo('Sphere', 1.7, 14, 10), mat('#d6dde2'), l * 11, 2.6, 0); }
        // O firewall: muralha em brasa dos dois lados da base
        cx(1, 2.6, 12.2, '#5a2a22', l * 18, 0, 0); cx(1.15, .25, 12.2, '#ff7a3c', l * 18, 2.6, 0, 1); for (const z of [-4, 0, 4]) { peca(g, geo('Cone', .5, 1.3 + r(), 5), mat('#ffb347', 1), l * 18, 3.3, z + r()); cx(.2, 1.6, .5, '#ff5a3c', l * 17.45, .4, z, 1); }
        cx(5, 1 + r() * 2.5, 6, '#2b3542', l * 25, 0, 0); cx(3, .12, .1, '#ff4d40', l * 25, .7, 3.05, 1); cx(6, 1 + r() * 2, 5, '#252e3a', l * 34, 0, 2);
      }
      if (i % 4 === 0) { const l = um([-1, 1]); cx(.5, 4.2, .5, '#56616e', l * 7, 0, 0); cx(1.6, .9, 1.6, '#2b3542', l * 7, 4.2, 0); cx(1.3, .3, .1, '#fff0b8', l * 7, 4.5, .85, 1); }
    }
    return g;
  }
  function montarCenario(n) {
    const f = FASES[n]; cenario.forEach((o) => cena.remove(o));
    cena.background.set(f.ceu); cena.fog.color.set(f.ceu); chao.material.color.set(f.chao);
    cenario = Array.from({ length: TRECHOS }, (_, i) => { const o = criarTrecho(f.cenario, i); o.position.set(0, -8, 12 - i * TRECHO); cena.add(o); return o; });
  }

  // Estado
  const aviao = new T.Group(), modelos = {}; cena.add(aviao);
  function vestir(tipo) { aviao.clear(); aviao.add(modelos[tipo] ??= criarModelo(tipo)); }
  vestir('rmax');
  const onda = peca(cena, geo('Torus', 1, .06, 6, 48), mat('#ff8479', 1), 0, 0, 0, Math.PI / 2); onda.visible = false;
  const trofeu = new T.Group(), miniatura = criarAviao('#e9b949'); trofeu.visible = false; cena.add(trofeu); trofeu.add(miniatura);
  peca(trofeu, geo('Cylinder', .1, .1, 1.5, 8), mat('#e9b949'), 0, -1, 0); peca(trofeu, geo('Cylinder', 1, 1.3, .7, 8), mat('#5a3422'), 0, -2, 0); peca(trofeu, geo('Box', 1, .3, .1), mat('#e9b949'), 0, -2, 1.16);
  const premio = criarModelo('r2'); premio.position.set(0, 2.5, 0); premio.scale.setScalar(.7); trofeu.add(premio);
  let item = null, recolhidas = 0, aparicoes = 0, montagem = 0, tempoAviso = 0;
  let estado = 'inicio', fase = 0, vidas, pontos = 0, t, nasce, recarga, missil, invulneravel, carga, chefe, limite = 9, fundo = 3, tempoOnda = 0;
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
    $('#dados').textContent = `Vidas: ${vidas}\nPeças: ${recolhidas} de ${POR_FASE}\nPontos: ${pontos}`;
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
    if (vidas <= 0) { estado = 'perdeu'; $('#derrota-texto').textContent = `Você caiu na fase ${FASES[fase].nome} com ${pontos} pontos. As fases já vencidas continuam abertas.`; mostrar('#derrota'); }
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
    const tipos = ['bug', 'bug', 'zig', 'atirador', 'cacador'].slice(0, 2 + Math.min(3, fase + (t > 25 ? 1 : 0) + (t > 45 ? 1 : 0)));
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
    piscarChamas(aviao);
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
    if (t < DURACAO) { nasce -= dt; if (nasce <= 0) { nasce = 1.3 - fase * .12 - t / DURACAO * .2; nascer(); } }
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
    if (!item && aparicoes < POR_FASE && t > 8 + aparicoes * 20) {
      const n = fase * POR_FASE + aparicoes++; item = new T.Group(); const eixo = new T.Group(), parte = criarParte(n, '#e9b949'), pequena = [2, 6, 7, 9, 10, 11, 12, 13].includes(n); parte.position.set(-CENTRO[n][0], n === 12 || n === 13 ? .24 : 0, -CENTRO[n][1]); eixo.add(parte); eixo.scale.setScalar(pequena ? 1.8 : 1.2); item.add(eixo); item.nome = PECAS[n];
      peca(item, geo('Torus', 1.9, .1, 6, 24), mat('#fff0b8', 1), 0, 0, 0, Math.PI / 2);
      item.position.set((Math.random() * 1.4 - .7) * limite, 0, -45); cena.add(item);
    }
    if (item) {
      item.position.z += 9 * dt; item.children[0].rotation.y += dt * 2;
      if (Math.hypot(item.position.x - p.x, item.position.z - p.z) < 2.5) { recolhidas++; const cura = vidas < VIDAS; if (cura) vidas++; $('#achou').textContent = `Peça recolhida: ${item.nome}${cura ? '. Mais uma vida!' : ''}`; $('#achou').hidden = false; tempoAviso = 1.7; explodir(item.position, '#ffd15c', 14); pontos += 100; bip(520, 1300, .35, .07); cena.remove(item); item = null; }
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
    for (const o of cenario) { o.position.z += 13 * dt; if (o.position.z > 18) { o.position.z -= TRECHO * TRECHOS; } }
    for (let i = cacos.length; i--;) { const k = cacos[i]; k.t -= dt; k.m.position.x += k.v[0] * dt; k.m.position.y += k.v[1] * dt; k.m.position.z += k.v[2] * dt; k.m.rotation.x += dt * 9; k.m.scale.setScalar(Math.max(.01, k.t / .6)); if (k.t <= 0) tirar(cacos, i); }
    if (tempoOnda > 0) { tempoOnda -= dt; onda.scale.setScalar(1 + (.7 - tempoOnda) * 60); if (tempoOnda <= 0) onda.visible = false; }
    if (trofeu.visible) {
      montagem += dt; trofeu.rotation.y += dt * .6;
      miniatura.children.forEach((g, n) => { const k = Math.min(1, Math.max(0, (montagem - .3 - n * .28) / .7)), f = (1 - k) ** 3; g.position.set(CENTRO[n][0] * 3 * f, 5 * f, CENTRO[n][1] * 2 * f); g.visible = k > 0; });
      premio.visible = montagem > 5; premio.position.y = 2.5 + Math.sin(montagem * 1.5) * .15;
    }
    camera.position.x += (aviao.position.x * .18 - camera.position.x) * Math.min(1, dt * 4);
  }

  // Telas e fluxo
  const TELAS = ['#inicio', '#preparo', '#historia', '#derrota', '#vitoria', '#descanso'];
  function mostrar(id) {
    TELAS.forEach((x) => { $(x).hidden = x !== id; }); palco.classList.toggle('voando', !id);
    $('#placar').hidden = !!id;
    if (id) { teclas = {}; atirando = false; $('#chefe').hidden = $('#achou').hidden = true; $('#firewall').hidden = true; $(id).scrollTop = 0; $(id).querySelector('h1, h2').focus({ preventScroll: true }); }
    else { tela.focus({ preventScroll: true }); $('#chefe').hidden = !chefe; }
  }
  // Fases vencidas ficam guardadas no navegador de quem joga
  const feitas = new Set();
  try { for (const n of JSON.parse(localStorage.getItem('missao-feitas')) || []) if (FASES[n]) feitas.add(n); } catch { /* começa do zero */ }
  function guardar() { try { localStorage.setItem('missao-feitas', JSON.stringify([...feitas])); } catch { /* sem armazenamento: segue o jogo */ } }
  const completo = () => feitas.size === FASES.length;
  function criar(tag, texto, classe) { const e = document.createElement(tag); if (texto) e.textContent = texto; if (classe) e.className = classe; return e; }

  function montarMenu() {
    $('#missoes').replaceChildren(...FASES.map((f, n) => {
      const li = criar('li'), b = criar('button', '', feitas.has(n) ? 'feita' : ''); b.type = 'button'; b.onclick = () => preparar(n);
      b.append(criar('strong', `${n + 1}. ${f.nome}`), criar('span', feitas.has(n) ? 'Vencida, história aberta' : `Chefe: ${f.chefe}`)); li.append(b); return li;
    }));
    $('#ver-trofeu').hidden = !completo(); $('#progresso').hidden = !feitas.size;
    $('#progresso').textContent = completo() ? 'Todas as histórias abertas.' : `Histórias abertas: ${feitas.size} de ${FASES.length}.`;
  }
  function abrirMenu() {
    limpar(); estado = 'inicio'; fase = 0; trofeu.visible = false; montarCenario(0); montarMenu(); vestir('rmax');
    aviao.visible = true; aviao.rotation.z = 0; aviao.position.set(limite > 6 ? 5 : 1.5, 0, limite > 6 ? 0 : 5); mostrar('#inicio');
  }
  // O prêmio de quem vence tudo: voar com o stealth em qualquer fase
  let stealth = false;
  const escolhido = () => stealth && completo() ? 'r2' : FASES[fase].aviao;
  function mostrarAviao() {
    vestir(escolhido()); $('#preparo-aviao').textContent = `Avião: ${AVIOES[escolhido()]}.`;
    $('#trocar').hidden = !completo(); $('#trocar').textContent = stealth ? 'Usar o avião da fase' : 'Usar o stealth R-2';
  }
  function preparar(n) {
    fase = n; const f = FASES[n]; montarCenario(n);
    $('#preparo-nome').textContent = `Fase ${n + 1}: ${f.nome}`; $('#preparo-texto').textContent = f.texto;
    $('#preparo-desafio').textContent = `Desafio: junte 3 peças do R-Max e vença o chefe ${f.chefe}. Arma: ${f.arma.charAt(0).toLowerCase() + f.arma.slice(1)}.`;
    $('#reler').hidden = !feitas.has(n); mostrarAviao(); mostrar('#preparo');
  }
  function contarHistoria(venceu) {
    const f = FASES[fase]; estado = 'historia'; aviao.visible = false;
    $('#historia-nome').textContent = f.nome; $('#historia-aviso').textContent = venceu ? `Fase vencida com ${pontos} pontos. Esta parte da minha história está aberta.` : 'Você já abriu esta parte da minha história.';
    $('#capitulos').replaceChildren(...f.historia.map(([titulo, texto, link, rotulo]) => {
      const d = criar('div'); d.append(criar('h3', titulo), criar('p', texto)); if (link) { const a = criar('a', rotulo); a.href = link; d.append(a); } return d;
    }));
    $('#ir-trofeu').hidden = !completo(); mostrar('#historia');
  }
  function mostrarTrofeu() {
    limpar(); aviao.visible = false; trofeu.visible = true; montagem = 0; cenario.forEach((o) => cena.remove(o)); cenario = []; estado = 'venceu'; const f = FASES[4]; cena.background.set(f.ceu); cena.fog.color.set(f.ceu); chao.material.color.set(f.chao);
    $('#vitoria-texto').textContent = `Você venceu as ${FASES.length} fases, juntou as ${PECAS.length} peças e montou o R-Max dourado. Prêmio liberado: o bombardeiro stealth R-2, para usar em qualquer fase. Agora que conhece minha rota, que tal conversar?`; mostrar('#vitoria');
  }
  function comecarFase(n) {
    limpar(); fase = n; vestir(escolhido()); t = 0; nasce = 1.2; recarga = missil = 0; invulneravel = 1.5; carga = 0; vidas = VIDAS; pontos = 0;
    recolhidas = aparicoes = 0; trofeu.visible = false; destino = null; aviao.visible = true; aviao.position.set(0, 0, fundo - 1); montarCenario(n); estado = 'jogo'; mostrar(null); placar();
    $('#achou').textContent = matchMedia('(pointer: coarse)').matches ? 'Arraste o dedo para voar e atirar' : 'Setas ou mouse para voar, espaço ou clique para atirar'; $('#achou').hidden = false; tempoAviso = 4.5;
  }
  function concluir() { limpar(); feitas.add(fase); guardar(); contarHistoria(true); }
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

  $('#comecar').onclick = () => { ligarAudio(); comecarFase(fase); };
  $('#tentar').onclick = $('#repetir').onclick = () => { ligarAudio(); comecarFase(fase); };
  $('#trocar').onclick = () => { stealth = !stealth; mostrarAviao(); };
  $('#reler').onclick = () => contarHistoria(false);
  $('#ver-trofeu').onclick = $('#ir-trofeu').onclick = mostrarTrofeu;
  palco.querySelectorAll('.ir-menu').forEach((b) => { b.onclick = abrirMenu; });
  $('#voltar').onclick = () => { estado = 'jogo'; antes = performance.now(); mostrar(null); placar(); };
  $('#pausa').onclick = pausar; $('#firewall').onclick = usarFirewall;
  $('#som').onclick = (e) => { som = !som; e.currentTarget.textContent = som ? 'Som ligado' : 'Som desligado'; };
  document.addEventListener('visibilitychange', () => { if (document.hidden) pausar(); }); addEventListener('blur', pausar);

  montarCenario(0); montarMenu(); aviao.position.set(limite > 6 ? 5 : 1.5, 0, limite > 6 ? 0 : 5);
  new ResizeObserver(medir).observe(tela); medir(); requestAnimationFrame(quadro);
})();
