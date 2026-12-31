// Missão 3D: jogo de tiro com 5 fases. Usa js/vendor/three.min.js
(() => {
  const $ = (id) => document.querySelector(id);
  const palco = $('#missao'), tela = palco.querySelector('canvas');
  const T = THREE;

  // Textos, cores e dificuldade: mude aqui
  // Cada fase conta um pedaço da história e libera um trecho do portfólio.
  // capitulos: o conteúdo completo que abre quando a fase é vencida. fatos: um aparece no começo de cada trecho. Chefe: [nome, modelo, vida, cor, ataques]
  const FASES = [
    { nome: 'Infraestrutura', trecho: 'Minha história', ancora: 'historia', aviao: 'r21', ceu: '#16212e', chao: '#3a4654', cenario: 'datacenter',
      capitulos: [['Onde tudo começou', 'Aos 14 anos, achei um ferro de solda nas coisas do meu avô e tentei consertar meu PlayStation. Desde então, quero entender como as coisas funcionam por dentro.'],
        ['Engenharia de Telecomunicações, CEFET-RJ', 'De 2013 a 2016, aprendi na prática sobre componentes eletrônicos e hardware. Não concluí o curso, mas essa base me acompanha até hoje.'],
        ['Eletrônica, FAETEC Henrique Lage', 'De 2017 a 2018, ampliei a formação para programação, redes, controle e automação.']],
      historia: 'Toda história de TI começa com alguém abrindo um aparelho que não devia. A minha começou aos 14 anos, com um PlayStation quebrado e o ferro de solda do meu avô.',
      fatos: ['Aos 14 anos, abri meu PlayStation quebrado para tentar consertar sozinho.', 'De 2013 a 2016: estudei Engenharia de Telecomunicações no CEFET-RJ, com muito hardware na prática.', 'Na Secretaria de Educação de Maricá, cuidei de computadores, impressoras e suporte.'],
      chefes: [['Faísca', 'biplano', 24, '#d98a2b', ['perseguir', 'varrer']], ['Fusível', 'monomotor', 32, '#4f8f5b', ['varrer', 'investida']],
        ['Curto-circuito', 'disco', 60, '#d9b52b', ['laser', 'perseguir', 'varrer', 'investida', 'cortina']]] },
    { nome: 'AWS', trecho: 'Nuvem e mentoria', ancora: 'nuvem', aviao: 'r29', ceu: '#8fbbdc', chao: '#3f78a6', cenario: 'nuvens',
      capitulos: [
        ['AWS Certified Cloud Practitioner', 'Estudei computação em nuvem na Escola da Nuvem e conquistei a certificação em 2025.'],
        ['Mentor voluntário', 'Voltei para acompanhar 3 turmas em conceitos de nuvem, laboratórios práticos e simulados para a prova oficial.'],
        ['8 alunos aprovados', 'É o resultado da mentoria na certificação da AWS.']],
      historia: 'Depois de anos com o hardware na mão, descobri que dava para ligar um servidor sem sair da cadeira. Minhas costas agradeceram, e eu fui estudar AWS.',
      fatos: ['2025: entrei na Escola da Nuvem para aprender AWS.', 'Conquistei a certificação AWS Certified Cloud Practitioner.', 'Voltei como mentor voluntário: 3 turmas e 8 alunos aprovados.'],
      chefes: [['Latência', 'caca', 55, '#6f86a8', ['investida', 'perseguir']], ['Conta Surpresa', 'canard', 65, '#2f9a9a', ['laser', 'circular', 'perseguir']],
        ['Servidor Sobrecarregado', 'medusa', 120, '#5b6f8f', ['laser', 'varrer', 'misseis', 'escolta', 'cortina', 'espiral']]] },
    { nome: 'DevOps', trecho: 'Projetos', ancora: 'projetos', aviao: 'r16', ceu: '#c98a6a', chao: '#4a4d52', cenario: 'porto',
      capitulos: [
        ['Bootcamp DevOps, Escola Atlântico Avanti', 'Aprendi a usar Docker, Terraform e Ansible.'],
        ['Bolsa Futuro Digital, Softex Pernambuco', 'Formação em desenvolvimento backend com Python, em 2025.'],
        ['Automação de dados financeiros', 'Projeto em Python que coleta dados de ações e gera relatórios com gráficos e exportação para Excel.', 'https://github.com/rapharossepro/finance_data_automation', 'Ver o código no GitHub'],
        ['Visargo', 'Assistente de foco nos estudos, pensado para pessoas com TDAH. Usa Python e visão computacional para perceber distração e cansaço pela webcam.', 'portfolio.html#projetos', 'Ver no portfólio']],
      historia: 'Regra número um: se você fez a mesma coisa três vezes na mão, automatize. Regra número dois: nunca faça deploy na sexta. O inimigo desta fase não leu a regra dois.',
      fatos: ['A nuvem me apresentou à cultura DevOps: automatizar o que se repete.', 'No bootcamp da Escola Atlântico Avanti, aprendi Docker, Terraform e Ansible.', 'Na Softex Pernambuco, estudei desenvolvimento backend com Python.'],
      chefes: [['Bug em Produção', 'planador', 85, '#e8e2d0', ['laser', 'circular', 'misseis']], ['Deploy de Sexta', 'quadrimotor', 100, '#8a4fc4', ['laser', 'investida', 'varrer', 'perseguir']],
        ['Pipeline Quebrado', 'colosso', 180, '#53657a', ['laser', 'escolta', 'misseis', 'varrer', 'circular', 'espiral', 'cortina']]] },
    { nome: 'Redes', trecho: 'Onde eu atuo', ancora: 'atuacao', aviao: 'r22', ceu: '#131d33', chao: '#2a3340', cenario: 'cidade',
      capitulos: [
        ['TI da Secretaria de Educação de Maricá', 'De 2017 a 2021, cuidei de computadores, redes e impressoras.'],
        ['Suporte de primeiro e segundo nível', 'Atendi usuários de Windows e Linux e trabalhei com Active Directory, VMware e Grafana.']],
      historia: 'Quando a internet cai, todo mundo lembra que existe alguém de redes. Eu já fui essa pessoa. E aprendi que rede também se faz com gente.',
      fatos: ['2017 e 2018: Eletrônica na FAETEC, com redes, controle e automação.', 'Em Maricá, cuidei da infraestrutura de redes da Secretaria de Educação.', 'Rede também é gente: ajudei a criar a DevMar e fundei a MCM Techno.'],
      chefes: [['Cabo Solto', 'canard', 100, '#d9643a', ['laser', 'investida', 'circular']], ['Loop de Rede', 'bimotor', 115, '#3f6f9f', ['laser', 'varrer', 'misseis', 'perseguir']],
        ['Rede Fora do Ar', 'olho', 240, '#3b4258', ['laser', 'circular', 'escolta', 'misseis', 'investida', 'espiral', 'cortina']]] },
    { nome: 'Cibersegurança', trecho: 'Próximo destino e contato', ancora: 'contato', aviao: 'r2', ceu: '#0b0f1f', chao: '#1b2230', cenario: 'base',
      capitulos: [
        ['Hoje', 'Sou projetista trainee de sistemas aeronáuticos na DESAER e diretor de processos da MCM Techno, cooperativa que fundei.'],
        ['Para onde vou', 'Estou direcionando minha carreira para cibersegurança e DevSecOps, com interesse especial em infraestrutura. Agora quero aprender a proteger tudo o que já montei.', 'portfolio.html#contato', 'Falar comigo']],
      historia: 'Aqui está ele: o Ransomware que trancou meu portfólio. Ele pediu resgate em bitcoin. Eu mandei um avião.',
      fatos: ['Já mexi com hardware, cuidei de redes e estudei nuvem. Faltava aprender a proteger tudo isso.', 'Hoje sou projetista trainee de sistemas aeronáuticos na DESAER.', 'Próximo destino: cibersegurança e DevSecOps.'],
      chefes: [['Phishing', 'asa', 130, '#2f8fc0', ['laser', 'perseguir', 'investida', 'misseis']], ['Cavalo de Troia', 'cargueiro', 150, '#8a5a34', ['laser', 'escolta', 'varrer', 'misseis']],
        ['Ransomware', 'mae', 380, '#a11d2f', ['laser', 'circular', 'investida', 'misseis', 'escolta', 'varrer', 'espiral', 'cortina']]] },
  ];
  // Poderes definitivos: cada chefe vencido e cada nível sorteiam 3 para o jogador escolher 1. [nome, tipo, texto por nível]
  const AVIOES = { r21: 'R-21, inspirado nos MiG de asa delta', r29: 'R-29, inspirado nos MiG de dois motores', r16: 'R-16, inspirado nos caças leves de um motor', r22: 'R-22, inspirado no F-22', rmax: 'R-Max, o prêmio de quem venceu tudo', r2: 'R-2, bombardeiro stealth em forma de asa' };
  const PODERES = {
    multi: ['Tiro múltiplo', 'Ataque', ['Tiro duplo: 2 tiros retos de cada vez.', 'Tiro triplo: 3 tiros retos de cada vez.', 'Tiro quádruplo: 4 tiros retos de cada vez.', 'O tiro vira um leque: 6 tiros que abrem para os lados e cobrem muito mais espaço.']],
    dano: ['Munição pesada', 'Ataque', Array(5).fill('Tiros e mísseis causam mais 20% de dano.')],
    missil: ['Míssil triplo', 'Ataque', ['Três mísseis saem do bico, cada um atrás de um inimigo. Um deles derruba os mísseis que vêm na sua direção.', 'Os mísseis saem com o dobro da frequência.']],
    laser: ['Laser contínuo', 'Ataque', ['Um feixe que atravessa tudo por 10 segundos. Você ativa quando quiser, e ele recarrega em 50 segundos.']],
    cadencia: ['Tiro rápido', 'Ataque', ['Atira 25% mais rápido.', 'Atira 50% mais rápido que no início.', 'Atira 75% mais rápido que no início.']],
    bumerangue: ['Tiro bumerangue', 'Ataque', ['Acerta um alvo, pula para outros 2 e volta para o avião.', 'Acerta até 5 alvos antes de voltar.']],
    drone: ['Drone de apoio', 'Ataque', ['Um drone voa ao seu lado e atira junto.', 'Um segundo drone cobre o outro lado.']],
    perfura: ['Tiro perfurante', 'Ataque', ['Cada tiro atravessa um inimigo e acerta o próximo.']],
escudo: ['Escudo refletor', 'Defesa', ['Por 50 segundos nada te atinge, e os tiros voltam para os inimigos. Você ativa, e ele recarrega em 3 minutos.', 'O escudo refletor recarrega em 2 minutos.']],
    firewall: ['Barreira de fogo', 'Defesa', ['Um anel de fogo queima o que encostar por 9 segundos. Acende sozinho a cada 35 abates.']],
    flares: ['Flares', 'Defesa', ['Distraem inimigos e mísseis por 5 segundos. Saem sozinhos quando há perigo e recarregam a cada 18 segundos.']],
    blindagem: ['Blindagem', 'Defesa', Array(2).fill('Aumenta sua vida máxima em 25%.')],
    reflexo: ['Campo de reflexão', 'Defesa', ['Cada tiro que chega perto tem 50% de chance de voltar para o inimigo.']],
    ima: ['Ímã de itens', 'Defesa', ['Os itens vêm até você, e a chance de cair item aumenta 50%.']],
    radar: ['Radar de cristais', 'Defesa', ['Ganha 25% mais EXP e puxa cristais de mais longe.', 'Ganha 50% mais EXP e puxa cristais de mais longe ainda.']],
    reparo: ['Reparo em voo', 'Defesa', ['Recupera 1% da vida por segundo.']],
  };

  // Três peças por fase, na ordem em que aparecem. Juntas, formam o troféu
  const PECAS = ['Fuselagem', 'Bico', 'Cabine', 'Entradas de ar', 'Asa esquerda', 'Asa direita', 'Canard esquerdo', 'Canard direito', 'Elevons',
    'Motor esquerdo', 'Motor direito', 'Bocais de escape', 'Míssil esquerdo', 'Míssil direito', 'Derivas'];
  // O leque do nível 5 do tiro múltiplo: posição de saída e quanto cada tiro abre para o lado
  const LEQUE = [[-.25, 0], [.25, 0], [-.75, -3.5], [.75, 3.5], [-1.3, -10], [1.3, 10]];
  const POR_FASE = 3;
  // Ajustes de dificuldade
  // Uma coluna por fase, da 1 à 5
  const DIF = {
    criaturaVida: [1, 2, 5, 9, 14], criaturaVel: [11, 13.5, 16, 18.5, 21], nascer: [1.1, .8, .62, .5, .4], hordas: [4, 5, 7, 9, 11], tamanho: [2, 2, 3, 3, 4],
    miniVida: [1.4, 3.5, 7.5, 13.5, 24], finalVida: [.95, 1.8, 3.5, 7, 5.6], cadencia: [.65, .8, 1.05, 1.5, 1.95], tiroVel: [1.3, 1.46, 1.66, 1.95, 2.18],
    hordaAtira: [0, 3.4, 2.2, 1.6, 1.1], // segundos entre tiros de cada horda; 0 não atira
  };
  const LASER_CHEFE = { aviso: 1.5, dura: [1.2, 1.5, 1.8, 2.1, 2.5], varre: [0, 0, 1.5, 2.6, 3.6], mini: 14, final: [12, 11, 10, 9, 8] }; // segundos de sirene, duração e velocidade com que o feixe anda por fase, e de quantos em quantos segundos o laser volta
  const DURACAO = 24;            // segundos de criaturas antes de cada chefe
  const VIDA = { base: 100, porNivel: 20 };              // vida no nível 1 e quanto cada nível soma
  const NIVEL = { dano: .02, velocidade: .01, cura: .25 }; // bônus de cada nível e parte da vida curada ao subir
  const GOLPE = [14, 27, 46, 72, 100];                   // dano de um tiro inimigo em cada fase
  const LASER_FINAL = .3, LASER_MINI = .1;               // parte da vida máxima que o laser de um chefe tira a cada 0,4 segundo
  const CARGA = 35;              // abates para acender a barreira de fogo
  const DURA_LASER = 10, RECARGA_LASER = 50, DANO_LASER = 32; // segundos ligado e segundos de recarga depois que ele apaga
  const TEMPO_ESCUDO = 50, ESPERA_ESCUDO = [180, 120]; // por nível, em segundos
  const DROP = .045, DROP_DUPLO = .25;                 // chance de item e chance de vir em dobro
  const RESISTENCIA = 1.4;       // multiplica a vida dos mini chefes
  const FINAL_VIDA = 10, FINAL_TIRO = 2; // chefe final: 10x a vida e 2x a cadência dos mini chefes, 20x a força
  const NUCLEO = { fechado: 7, aberto: 5, laser: 1.5, bomba: .25 }; // último chefe: segundos de cada estado, bônus do laser e parte da vida que a bomba tira
  const XP = { atirador: 3, guardiao: 15, mini: 12, final: 60 }, META_XP = (n) => 30 + n * 40; // experiência (as outras criaturas dão 1; a dos chefes é multiplicada pela fase) e quanto falta para cada nível
  const REFORCO = { nivel: [1, 5, 8, 12, 16], poderes: [0, 6, 12, 19, 26] }; // mínimo que o jogador recebe ao escolher cada fase no menu
  const TIRO_VEL = 40; // velocidade do tiro do jogador
  const MISSIL = { nosso: 23, deles: 18 }; // velocidades: o nosso é mais rápido, para alcançar o deles
  const MAX_CRIATURAS = 70;

  let desenhista;
  try { desenhista = new T.WebGLRenderer({ canvas: tela, antialias: true }); }
  catch { $('#inicio-texto').textContent = 'Este navegador não conseguiu abrir gráficos 3D, então o mundo vai ter que esperar. Abra o modo recrutador para ver meu currículo.'; $('#comecar').hidden = true; return; }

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
    } else if (tipo.startsWith('geo')) {
      const [f, cor] = [[geo('Tetrahedron', .8), '#ff9f43'], [geo('Box', .95, .95, .95), '#4fc3c7'], [geo('Octahedron', .75), '#f25f8b'], [geo('Icosahedron', .7), '#b7e35f']][+tipo[3]]; peca(g, f, mat(cor));
    } else if (tipo === 'guardiao') {
      peca(g, geo('Sphere', 1.1, 9, 7), mat('#e9b949')); peca(g, geo('Sphere', .65, 8, 6), mat('#6b3f10'), 0, .1, 1.1);
      for (const l of [-1, 1]) { peca(g, geo('Box', 1.7, .08, .9), mat('#fff3c4'), l * 1.5, .6, -.1, 0, 0, l * .35); peca(g, geo('Sphere', .16, 6, 5), mat('#ff5a4d', 1), l * .3, .35, 1.65); }
    } else {
      peca(g, geo('Cone', .5, 1.7, 5), mat('#d43b6a'), 0, 0, 0, Math.PI / 2); peca(g, geo('Box', 1.8, .08, .5), mat('#7a1d3c'), 0, 0, -.4);
    }
    return g;
  }
  // Aviões dos chefes, com o bico virado para o jogador (desenhos originais)
  const MODELOS = {
    biplano: { env: 5, corda: 1, raio: .45, comp: 2.4, helice: 1, duplo: true }, monomotor: { env: 5.6, corda: 1.1, raio: .5, comp: 2.8, helice: 1 },
    bimotor: { env: 7.4, corda: 1.2, raio: .6, comp: 3.6, helices: 1 }, quadrimotor: { env: 9, corda: 1.4, raio: .75, comp: 4.6, helices: 2 },
    cargueiro: { env: 9.4, corda: 1.6, raio: 1.1, comp: 4.6, jatos: 2, alta: true }, planador: { env: 9, corda: .7, raio: .4, comp: 3.2, jatos: 1 },
    caca: { env: 5.4, corda: 1.9, raio: .45, comp: 3.4, flecha: .65, cauda2: true, fogo: true }, canard: { env: 5.8, corda: 1.5, raio: .45, comp: 3.4, flecha: .5, canard: true, fogo: true },
    asa: { env: 9.6, corda: 2.6, raio: .85, comp: 1.8, flecha: .5, fogo: true, semCauda: true },
    disco: { env: 8.5 }, medusa: { env: 7.5 }, colosso: { env: 10 }, olho: { env: 8.5 }, mae: { env: 11 }, // naves alienígenas dos chefes finais
  };
  function criarNave(modelo) {
    const g = new T.Group(), P = Math.PI, roda = (n, raio, f) => { for (let i = 0; i < n; i++) { const a = i / n * P * 2; f(Math.sin(a) * raio, Math.cos(a) * raio, a); } };
    const anel = (raio, y, n, cor) => { const h = new T.Group(); roda(n, raio, (x, z) => peca(h, geo('Sphere', .24, 7, 5), mat(cor, 1), x, y, z)); h.name = 'volta'; g.add(h); return h; };
    if (modelo === 'disco') { // disco voador com cúpula
      peca(g, geo('Cylinder', 2.3, 4.2, .9, 18), mat('#8f9db3'), 0, .45, 0); peca(g, geo('Cylinder', 4.2, 1.9, .9, 18), mat('#56637a'), 0, -.45, 0); peca(g, geo('Sphere', 1.7, 14, 9), mat('#7df07a'), 0, 1, 0); peca(g, geo('Sphere', .55, 8, 6), mat('#1c3a1e'), 0, 1.9, 1); anel(3.6, .75, 10, '#ffe14d');
      for (const l of [-1, 1]) peca(g, geo('Cylinder', .22, .3, 1.8, 8), mat('#d9b52b'), l * 1.6, -.4, 3.8, P / 2);
    }
    if (modelo === 'medusa') { // sino biológico com tentáculos
      peca(g, geo('Sphere', 2.9, 14, 10), mat('#8a3fc4'), 0, .7, -.6).scale.set(1.25, .75, 1); peca(g, geo('Torus', 3, .4, 7, 20), mat('#d06be8'), 0, 0, -.5, P / 2); peca(g, geo('Sphere', .95, 10, 8), mat('#ff5fae', 1), 0, .5, 2.1); roda(6, 2, (x, z) => peca(g, geo('Sphere', .5, 7, 5), mat('#63f0c8', 1), x, 2, z - .6));
      for (let i = -3; i <= 3; i++) for (let j = 0; j < 4; j++) { const q = peca(g, geo('Sphere', .42 - j * .07, 7, 5), mat(j % 2 ? '#d06be8' : '#6a2b9c'), i * 1.05, -.3, 2.4 + j * .75); q.name = 'tentaculo'; q.fase = i + j * .6; q.x0 = q.position.x; q.forca = j * .22; }
    }
    if (modelo === 'colosso') { // cruzador blindado com garras
      peca(g, geo('Box', 4.2, 1.6, 4.4), mat('#4a5a52')); peca(g, geo('Box', 2.4, 1.3, 3), mat('#2d3a35'), 0, 1.3, -.4); peca(g, geo('Octahedron', 1), mat('#ff5a4d', 1), 0, .5, 2.5); for (let i = -2; i <= 2; i++) peca(g, geo('Cone', .35, 1.5, 5), mat('#c7d65a'), i * .9, 1.2, -2.2, -.7);
      for (const l of [-1, 1]) { peca(g, geo('Box', 2.6, .8, 1.2), mat('#35453e'), l * 3.1, 0, -.6, 0, l * .4); peca(g, geo('Sphere', .95, 9, 7), mat('#c7d65a'), l * 4.3, 0, .2); for (const k of [-.45, .45]) peca(g, geo('Cone', .38, 2.8, 5), mat('#dfe8d8'), l * 4.3 + k, 0, 1.9, P / 2, 0, k * .4); peca(g, geo('Cylinder', .3, .36, 2, 8), mat('#1c2521'), l * 1.4, -.2, 2.8, P / 2); }
    }
    if (modelo === 'olho') { // olho gigante com luas em órbita
      peca(g, geo('Sphere', 2.6, 16, 12), mat('#e9e2d2')); peca(g, geo('Sphere', 1.5, 14, 10), mat('#2f7fd9', 1), 0, .9, 1.5); peca(g, geo('Sphere', .8, 12, 9), mat('#0a0d18'), 0, 1.4, 2.35); peca(g, geo('Torus', 3.9, .28, 7, 28), mat('#3b4258'), 0, 0, 0, P / 2);
      roda(9, 3.9, (x, z, a) => peca(g, geo('Cone', .38, 1.5, 5), mat('#ff8a3d'), x * 1.12, 0, z * 1.12, P / 2, 0, -a)); const h = new T.Group(); roda(4, 5, (x, z) => { peca(h, geo('Icosahedron', .7), mat('#7d5bd0'), x, .3, z); peca(h, geo('Sphere', .28, 7, 5), mat('#ffe14d', 1), x, .95, z); }); h.name = 'volta'; g.add(h);
    }
    if (modelo === 'mae') { // nave-mãe com núcleo de cristal
      peca(g, geo('Cylinder', 2.6, 3.4, 1.4, 6), mat('#3a1220')); peca(g, geo('Octahedron', 1.7), mat('#ffe14d', 1), 0, .4, 0).name = 'nucleo'; for (const l of [-1, 1]) { const c = new T.Group(); c.name = 'porta'; c.lado = l; peca(c, geo('Box', 1.9, .5, 3.4), mat('#7a1d30'), 0, 0, 0, 0, 0, l * -.25); peca(c, geo('Box', .25, .56, 3.4), mat('#afbeca'), l * -.85, .22, 0); peca(c, geo('Box', .9, .56, .5), mat('#ff5a4d', 1), 0, .1, 0); c.position.set(l * .95, 1.35, 0); g.add(c); } peca(g, geo('Torus', 3.5, .35, 6, 6), mat('#a11d2f'), 0, .4, 0, P / 2);
      for (const l of [-1, 1]) { peca(g, geo('Box', 4, .5, 1.8), mat('#5a1a2c'), l * 3.9, 0, .2, 0, l * -.5); peca(g, geo('Cone', .7, 3.6, 5), mat('#a11d2f'), l * 5.4, 0, 1.9, P / 2); peca(g, geo('Cone', .5, 3, 5), mat('#5a1a2c'), l * 1.7, 0, 3.6, P / 2); peca(g, geo('Sphere', .5, 8, 6), mat('#ffb04d', 1), l * 3.4, .4, .5); peca(g, geo('Cone', .4, 2.4, 5), mat('#d8455e'), l * 1.6, 1.7, -2, -.6, 0, l * -.4); }
      anel(2.6, .95, 8, '#ff9fb0');
    }
    return g;
  }
  function criarChefe(modelo, cor) {
    if (!MODELOS[modelo].comp) return criarNave(modelo);
    const g = new T.Group(), d = MODELOS[modelo], c = mat(cor), e = mat('#1a2432'), brilho = mat('#ffb04d', 1), f = d.flecha || 0, R = d.raio, C = d.comp;
    peca(g, geo('Cylinder', R, R, C, 10), c, 0, 0, 0, Math.PI / 2); peca(g, geo('Cone', R, R * 2.2, 10), e, 0, 0, C / 2 + R * 1.1, Math.PI / 2);
    peca(g, geo('Cone', R, R * 3, 10), c, 0, 0, -C / 2 - R * 1.5, -Math.PI / 2); peca(g, geo('Sphere', R * .75, 9, 7), mat('#8fd3ff'), 0, R * .65, C * .28);
    const y = d.alta ? R * .85 : 0, helice = (x, z) => { peca(g, geo('Box', 1.5, .1, .06), mat('#c9d3dc'), x, y, z).name = 'gira'; };
    for (const l of [-1, 1]) {
      const x = l * d.env / 4, asa = (alt) => peca(g, geo('Box', d.env / 2, .13, d.corda), c, x, alt, -f * d.env * .16, 0, l * f, 0); asa(y); if (d.duplo) { asa(1.1); peca(g, geo('Box', .08, 1.1, .3), e, l * 1.7, .55, 0); }
      peca(g, geo('Box', .5, .16, d.corda * .7), mat('#e8eef4'), l * d.env * .46 * Math.cos(f), y, -f * d.env * .3, 0, l * f, 0);
      for (let i = 1; i <= (d.helices || d.jatos || 0); i++) { const mx = l * d.env * .17 * i + l * .3; peca(g, geo('Cylinder', .3, .26, 1.5, 8), e, mx, y - .15, .4, Math.PI / 2); if (d.helices) helice(mx, 1.25); else peca(g, geo('Sphere', .22, 7, 5), brilho, mx, y - .15, -.45); }
      if (!d.semCauda && !d.cauda2) peca(g, geo('Box', 1.3, .1, .6), c, l * .75, .2, -C / 2 - R * 2); if (d.cauda2) peca(g, geo('Box', .1, 1.1, .8), c, l * .55, .6, -C / 2 - .3, 0, 0, l * -.3);
      if (d.canard) peca(g, geo('Box', 1, .08, .45), c, l * .8, .1, C * .4, 0, l * .4, 0); if (d.fogo) peca(g, geo('Cone', .24, 1, 7), brilho, l * .32, 0, -C / 2 - R * 2.6, -Math.PI / 2);
    }
    if (!d.semCauda && !d.cauda2) peca(g, geo('Box', .12, 1.3, .8), c, 0, .75, -C / 2 - R * 1.8); if (d.helice) helice(0, C / 2 + R * 2);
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
  const trofeu = new T.Group(), miniatura = criarAviao('#e9b949'); trofeu.visible = false; cena.add(trofeu); trofeu.add(miniatura);
  peca(trofeu, geo('Cylinder', .1, .1, 1.5, 8), mat('#e9b949'), 0, -1, 0); peca(trofeu, geo('Cylinder', 1, 1.3, .7, 8), mat('#5a3422'), 0, -2, 0); peca(trofeu, geo('Box', 1, .3, .1), mat('#e9b949'), 0, -2, 1.16);
  // Efeitos dos poderes
  const vidro = (cor, o) => new T.MeshBasicMaterial({ color: cor, transparent: true, opacity: o, depthWrite: false });
  const bolha = peca(cena, geo('Icosahedron', 2.5, 2), vidro('#7fd0f5', .28)), feixe = new T.Group(), fogo = new T.Group(), cogumelo = new T.Group();
  peca(feixe, geo('Box', .35, .35, 1), mat('#ffffff', 1)); peca(feixe, geo('Box', 1.1, .8, 1), vidro('#ff4d5e', .5));
  const campo = peca(cena, geo('Torus', 4.4, .06, 6, 44), vidro('#ffe14d', .45), 0, 0, 0, Math.PI / 2);
  const feixeChefe = new T.Group(), miraChefe = peca(cena, geo('Box', 1, .1, 1), vidro('#ff3b3b', .55)); peca(feixeChefe, geo('Box', .8, .5, 1), mat('#fff1c9', 1)); peca(feixeChefe, geo('Box', 2.2, 1, 1), vidro('#ff5a1f', .55));
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; peca(fogo, geo('Cone', .5, 1.7, 6), mat(i % 2 ? '#ff7a2e' : '#ffc24d', 1), Math.sin(a) * 3.3, .3, Math.cos(a) * 3.3); }
  peca(cogumelo, geo('Cylinder', 1.1, 1.9, 7, 10), vidro('#ffb05c', .75), 0, 3.5, 0); peca(cogumelo, geo('Sphere', 3.6, 14, 10), vidro('#ff8a3d', .8), 0, 8, 0).scale.y = .65; peca(cogumelo, geo('Torus', 3.4, .9, 8, 22), vidro('#ffd48a', .75), 0, 7, 0, Math.PI / 2); peca(cogumelo, geo('Torus', 6, .5, 6, 30), vidro('#ffe6b8', .6), 0, .6, 0, Math.PI / 2);
  const drones = [-1, 1].map((l) => { const g = new T.Group(); peca(g, geo('Cone', .28, 1.3, 6), mat('#7fd0f5'), 0, 0, 0, -Math.PI / 2); peca(g, geo('Box', 1.3, .07, .35), mat('#eef3f6'), 0, 0, .2); g.lado = l; return g; });
  for (const o of [bolha, campo, feixe, fogo, cogumelo, feixeChefe, miraChefe, ...drones]) { cena.add(o); o.visible = false; }

  let montagem = 0, tempoAviso = 0, coleta = 0, recolhidas = 0, poderes = {}, esperaLaser = 0, esperaFlare = 0, nivel = 1, xp = 0, pendentes = 0, noChefe = false, quedas = 0, refletor = 0, esperaEscudo = 0, voltaFlare = 0, etapa = 0, tempoCogumelo = 0, velX = 0;
  let laser = 0, escudo = 0, firewall = 0, expDobro = 0, ondas = [], estoque = { flares: 1, bombas: 0, choques: 0 };
  const feitas = new Set(); // fases vencidas, guardadas no navegador de quem joga
  let estado = 'inicio', fase = 0, vida, pontos = 0, pontosFase = 0, t, nasce, recarga, missil, invulneravel, carga = 0, chefe, limite = 9, fundo = 3;
  let inimigos = [], tiros = [], tirosInimigos = [], cacos = [], itens = [], flares = [], bumerangues = [], cristais = [], esperaBumerangue = 0, hordas = [], agenda = [], teclas = {}, destino = null, atirando = false;
  const tirar = (lista, i) => { cena.remove(lista[i].m); lista.splice(i, 1); };
  const prender = (v, a, b) => Math.max(a, Math.min(b, v)), acaso = (l) => l[Math.floor(Math.random() * l.length)];
  const maxVida = () => Math.round((VIDA.base + VIDA.porNivel * (nivel - 1)) * (1 + .25 * (poderes.blindagem || 0))), curar = (parte) => { vida = Math.min(maxVida(), vida + maxVida() * parte); }, forcaNivel = () => 1 + NIVEL.dano * (nivel - 1);
  const limpar = () => { for (const l of [inimigos, tiros, tirosInimigos, cacos, itens, flares, bumerangues, cristais, ondas]) while (l.length) tirar(l, 0); hordas = []; if (chefe) cena.remove(chefe.m); chefe = null; apagarFeixe(); };

  // Música original: 8 compassos por tema, com graus da escala (null é pausa). Cada fase tem tom, andamento e melodia próprios
  const TEMAS = [
    { bpm: 126, tom: 45, escala: [0, 2, 3, 5, 7, 8, 10], baixo: [0, 5, 3, 4], a: [[0, null, 4, null, 3, 2, null, 4], [5, null, 4, 2, null, 0, 2, null], [3, null, 5, null, 7, 5, null, 3], [4, 3, 2, null, 1, null, 4, null]], b: [[7, null, 7, 6, 4, null, 2, null], [5, 6, 7, null, 9, null, 7, null], [8, null, 7, 5, null, 3, 5, null], [6, 5, 4, null, 4, 5, 6, null]] },
    { bpm: 118, tom: 48, escala: [0, 2, 4, 5, 7, 9, 11], baixo: [0, 4, 5, 3], a: [[4, null, null, 7, null, 6, 4, null], [1, null, 4, null, 6, null, 4, null], [2, null, null, 5, null, 7, 5, null], [3, null, 5, 7, null, 8, 7, null]], b: [[9, null, 8, 7, null, 4, null, 7], [8, null, 6, 4, null, 6, null, 8], [9, 7, 5, null, 7, null, 9, null], [10, null, 9, 7, 5, null, 7, null]] },
    { bpm: 134, tom: 43, escala: [0, 2, 3, 5, 7, 9, 10], baixo: [0, 0, 3, 6], a: [[0, 0, null, 2, null, 4, null, 2], [0, 0, null, 2, null, 6, 4, null], [3, 3, null, 5, null, 7, null, 5], [6, null, 5, null, 4, 2, 1, null]], b: [[7, null, 6, 7, null, 9, null, 7], [6, null, 4, 6, null, 7, 4, null], [5, 7, null, 9, null, 10, 9, null], [8, null, 6, null, 8, 6, 5, null]] },
    { bpm: 130, tom: 40, escala: [0, 2, 3, 5, 7, 8, 10], baixo: [0, 3, 5, 6], a: [[4, null, 2, 4, null, 7, null, 4], [5, null, 4, 2, null, 4, null, 2], [5, null, 7, 9, null, 7, 5, null], [6, null, 8, null, 6, 4, 3, null]], b: [[7, 9, null, 7, 4, null, 7, null], [9, null, 7, 5, null, 7, 9, null], [12, null, 11, 9, null, 7, null, 9], [10, null, 8, 6, null, 8, 10, null]] },
    { bpm: 142, tom: 38, escala: [0, 1, 4, 5, 7, 8, 10], baixo: [0, 1, 0, 6], a: [[0, null, 1, 2, null, 1, 0, null], [1, null, 2, 4, null, 3, 1, null], [4, null, 5, 4, 2, null, 1, null], [6, null, 5, 3, null, 1, null, 3]], b: [[7, null, 8, 9, null, 8, 7, null], [8, null, 9, 11, null, 10, 8, null], [11, 9, null, 8, 7, null, 4, null], [6, null, 8, null, 10, 8, 6, null]] },
  ];
  let ruido = null, eco = null, passo = 0, proximoPasso = 0;
  function preparar(ctx) {
    ruido = ctx.createBuffer(1, ctx.sampleRate * .2, ctx.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    eco = ctx.createGain(); eco.gain.value = .3; const atraso = ctx.createDelay(1), volta = ctx.createGain(); atraso.delayTime.value = .24; volta.gain.value = .32; eco.connect(atraso); atraso.connect(volta).connect(atraso); atraso.connect(ctx.destination);
  }
  function nota(ctx, midi, quando, dur, vol, tipo, comEco) {
    const o = ctx.createOscillator(), g = ctx.createGain(); g.gain.value = 0; o.type = tipo; o.frequency.value = 440 * 2 ** ((midi - 69) / 12); g.gain.setValueAtTime(0, quando); g.gain.linearRampToValueAtTime(vol, quando + .008); g.gain.exponentialRampToValueAtTime(.0001, quando + dur);
    o.connect(g).connect(ctx.destination); if (comEco) g.connect(eco); o.start(quando); o.stop(quando + dur + .02);
  }
  function batida(ctx, quando, tipo) {
    const g = ctx.createGain(); g.gain.value = 0; g.connect(ctx.destination);
    if (tipo === 'bumbo') { const o = ctx.createOscillator(); o.frequency.setValueAtTime(150, quando); o.frequency.exponentialRampToValueAtTime(42, quando + .12); g.gain.setValueAtTime(.13, quando); g.gain.exponentialRampToValueAtTime(.0001, quando + .15); o.connect(g); o.start(quando); o.stop(quando + .16); return; }
    const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), caixa = tipo === 'caixa'; n.buffer = ruido; f.type = 'highpass'; f.frequency.value = caixa ? 1400 : 7000; g.gain.setValueAtTime(caixa ? .05 : .016, quando); g.gain.exponentialRampToValueAtTime(.0001, quando + (caixa ? .13 : .04)); n.connect(f).connect(g); n.start(quando); n.stop(quando + .15);
  }
  // Toca uma semicolcheia. Com chefe na tela, o baixo e a bateria dobram
  function tocarPasso(ctx, n, quando, tema, luta) {
    const seg = 60 / (tema.bpm * (luta ? 1.12 : 1)) / 4, comp = Math.floor(n / 16) % 8, k = n % 16, grau = (g) => { const v = tema.escala.length; return tema.tom + 12 * Math.floor(g / v) + tema.escala[((g % v) + v) % v]; }, raiz = tema.baixo[comp % 4];
    if (k % 2 === 0) { const m = (comp < 4 && !luta ? tema.a : tema.b)[comp % 4][k / 2]; if (m !== null) nota(ctx, grau(m) + 24, quando, seg * 2.6, .03, 'square', true); }
    if (luta ? k % 2 === 0 : [0, 3, 6, 8, 11, 14].includes(k)) nota(ctx, grau(raiz) - (k % 4 ? 0 : 12) , quando, seg * 1.8, .085, 'triangle');
    if (k % 2) nota(ctx, grau(raiz + [0, 2, 4, 7][(k >> 1) % 4]) + 12, quando, seg * 1.2, .011, 'square');
    if (k % (luta ? 4 : 8) === 0 || k === 10) batida(ctx, quando, 'bumbo'); if (k === 4 || k === 12) batida(ctx, quando, 'caixa'); if (k % 2 === 0) batida(ctx, quando, 'prato');
    return seg;
  }
  setInterval(() => {
    if (!audio || audio.state !== 'running' || modoSom !== 0 || estado !== 'jogo') { proximoPasso = 0; return; }
    if (!ruido) preparar(audio); if (!proximoPasso || proximoPasso < audio.currentTime) proximoPasso = audio.currentTime + .05;
    while (proximoPasso < audio.currentTime + .2) proximoPasso += tocarPasso(audio, passo++, proximoPasso, TEMAS[fase], !!chefe);
  }, 60);

  // Som
  let audio, som = true, modoSom = 0; // 0: música e efeitos, 1: só efeitos, 2: sem som
  function bip(f1, f2, dur, vol = .05, tipo = 'square') {
    if (!som || !audio) return;
    const o = audio.createOscillator(), g = audio.createGain(), a = audio.currentTime;
    o.type = tipo; o.frequency.setValueAtTime(f1, a); o.frequency.exponentialRampToValueAtTime(f2, a + dur);
    g.gain.setValueAtTime(vol, a); g.gain.exponentialRampToValueAtTime(.0001, a + dur); o.connect(g).connect(audio.destination); o.start(); o.stop(a + dur);
  }

  const tecla = (k) => (innerWidth <= 800 ? '' : ` (${k})`);
  function escrever(id, texto) { const e = $(id); if (e.textContent !== texto) e.textContent = texto; }
  function placar() {
    escrever('#fase', `Fase ${fase + 1}: ${FASES[fase].nome}`);
    const ativos = [expDobro > 0 && `EXP em dobro: ${Math.ceil(expDobro)}s`, escudo > 0 && `Proteção: ${escudo}`, firewall > 0 ? `Fogo: ${Math.ceil(firewall)}s` : poderes.firewall && `Fogo: ${Math.round(carga / CARGA * 100)}%`, estoque.flares > 0 && `Flares: ${estoque.flares}`].filter(Boolean);
    const max = maxVida(), parte = vida / max; escrever('#vida-texto', `Vida: ${Math.max(1, Math.ceil(vida))} de ${max}`); $('#vida').value = parte; $('#vida').style.width = `${Math.min(330, 120 + (max - 100) * .4)}px`; $('#vida').className = parte < .3 ? 'baixa' : parte < .6 ? 'media' : '';
    escrever('#nivel', `Nível ${nivel}`); $('#xp').value = xp / META_XP(nivel);
    escrever('#dados', [`Chefes: ${etapa} de 3`, `Peças: ${[...feitas].filter((n) => n !== fase).length * POR_FASE + recolhidas} de ${PECAS.length}`, `Pontos: ${pontos}`, ...ativos].join('\n'));
    for (const [id, tem, nome, k, ativo, espera] of [['#laser', poderes.laser, 'Laser', 'V', laser, esperaLaser], ['#refletor', poderes.escudo, 'Escudo', 'C', refletor, esperaEscudo]]) {
      const b = $(id), e = Math.ceil(espera); b.hidden = !tem; b.disabled = espera > 0;
      escrever(id, ativo > 0 ? `${nome}: ${Math.ceil(ativo)}s` : e > 0 ? `${nome} em ${Math.floor(e / 60)}:${String(e % 60).padStart(2, '0')}` : `${nome}${tecla(k)}`);
    }
    $('#choque').disabled = !estoque.choques; escrever('#choque', `Onda: ${estoque.choques}${tecla('X')}`);
    $('#bomba').disabled = !estoque.bombas; escrever('#bomba', `Bomba: ${estoque.bombas}${tecla('B')}`);
  }
  function avisar(texto) { $('#achou').textContent = texto; $('#achou').hidden = !!chefe; tempoAviso = 1.8; }
  let tempoMemoria = 0;
  function lembrar(texto) { $('#memoria-texto').textContent = texto; $('#memoria').hidden = false; tempoMemoria = 7; }
  function explodir(p, cor, n = 9) {
    if (cacos.length > 160) n = 3;
    for (let i = 0; i < n; i++) { const m = peca(cena, geo('Tetrahedron', .24), mat(cor, 1), p.x, p.y, p.z); cacos.push({ m, v: [(Math.random() - .5) * 13, (Math.random() - .5) * 13, (Math.random() - .5) * 13], t: .6 }); }
  }

  // Tiros. Todo inimigo mira em alvoDe(): se houver flares no ar, ele vai atrás deles
  function atirar(x, vx, dano = 1) { tiros.push({ m: peca(cena, geo('Box', .13, .13, .95), mat('#fff0b8', 1), x, 0, aviao.position.z - 1.8, 0, -Math.atan(vx / TIRO_VEL), 0), vx, dano: dano * (1 + .2 * (poderes.dano || 0)) * forcaNivel() }); }
  function alvoDe(q) { let a = aviao.position, d = Infinity; for (const f of flares) { const k = Math.hypot(f.m.position.x - q.x, f.m.position.z - q.z); if (k < d) { d = k; a = f.m.position; } } return a; }
  const rastro = vidro('#ff2d2d', .4);
  // Tiro inimigo: igual ao do jogador, só que vermelho e com rastro
  function tiroInimigo(q, ang, vel) { const m = peca(cena, geo('Box', .26, .2, 1.25), mat('#ff2020', 1), q.x, 0, q.z + 1, 0, ang, 0); peca(m, geo('Box', .1, .06, .95), mat('#ffffff', 1), 0, .12, .05); peca(m, geo('Box', .5, .3, 1.6), rastro, 0, -.05, 0); peca(m, geo('Box', .2, .12, 2.2), rastro, 0, 0, -1.6); tirosInimigos.push({ m, vx: Math.sin(ang) * vel, vz: Math.cos(ang) * vel }); }
  function mirar(q, vel, desvio = 0) { const a = alvoDe(q), prever = a === aviao.position ? velX * .25 : 0; tiroInimigo(q, Math.atan2(a.x + prever - q.x, Math.max(1, a.z - q.z)) + desvio, vel); }
  function missilInimigo(q, lado) { const m = peca(cena, geo('Cone', .28, 1.2, 6), mat('#ff9f43', 1), q.x + lado * 1.5, 0, q.z, Math.PI / 2); tirosInimigos.push({ m, ang: lado * .7, vel: Math.min(11 + fase, MISSIL.deles / DIF.tiroVel[fase]), t: 0, guia: true }); }

  // forca multiplica o golpe da fase; porcento, se houver, tira uma parte da vida máxima
  function dano(forca = 1, porcento = 0, pausa = .7) {
    if (invulneravel > 0 || refletor > 0) return;
    if (escudo > 0) { escudo--; invulneravel = .7; explodir(aviao.position, '#7fd0f5', 12); bip(700, 300, .2, .07); return; }
    const golpe = porcento ? maxVida() * porcento : GOLPE[fase] * forca; vida -= golpe; invulneravel = pausa; explodir(aviao.position, '#ff8479', 12); bip(220, 50, .4, .1, 'sawtooth');
    if (vida <= 0) { noChefe = !!chefe; if (chefe?.final) quedas++; estado = 'perdeu'; mostrar('#derrota'); }
  }
  const ferir = (e, n) => { e.vida -= n; e.m.scale.setScalar(1.12); };
  function abater(i, semItem) {
    const e = inimigos[i], q = e.m.position; explodir(q, '#ffd15c'); bip(320, 70, .16); pontos += e.pontos; carga = Math.min(CARGA, carga + 1); soltarXp(q, XP[e.tipo] || 1, e.tipo === 'guardiao' ? 5 : 1);
    const vezes = Math.random() < DROP_DUPLO ? 2 : 1;
    if (e.tipo === 'guardiao' || (!semItem && Math.random() < DROP * (poderes.ima ? 1.5 : 1))) for (let k = 0; k < vezes; k++) soltar(e.tipo === 'guardiao' ? 'bomba' : acaso(['flares', 'choque', 'choque', 'escudo', 'vida']), { x: q.x + (k ? 3 : 0) * (q.x > 0 ? -1 : 1), z: q.z });
    tirar(inimigos, i);
  }

  // Experiência: cristais que o avião puxa quando passa perto
  const cristal = vidro('#8dff6a', .34); // transparente, para não esconder os tiros
  function soltarXp(q, valor, partes = 1) {
    for (let i = 0; i < partes; i++) {
      if (cristais.length > 80) { ganharXp(valor / partes); continue; }
      const m = peca(cena, geo('Octahedron', Math.min(.5, .2 + valor / partes * .03)), cristal, q.x + (partes > 1 ? (Math.random() - .5) * 7 : 0), 0, q.z + (partes > 1 ? (Math.random() - .5) * 5 : 0)); cristais.push({ m, valor: valor / partes });
    }
  }
  function ganharXp(n) { xp += n * (expDobro > 0 ? 2 : 1) * (1 + .25 * (poderes.radar || 0)); while (xp >= META_XP(nivel)) { xp -= META_XP(nivel); nivel++; pendentes++; curar(NIVEL.cura); bip(500, 1500, .5, .08, 'triangle'); } }

  // Itens que caem dos inimigos
  const ITENS = { escudo: ['Proteção contra 3 golpes', '#7fd0f5'], flares: ['Mais 1 flare', '#ffb04d'], vida: ['Vida recuperada', '#7fe0b0'], choque: ['Onda de choque pronta', '#c58bff'], exp: ['EXP em dobro por 30 segundos', '#8dff6a'], bomba: ['Bomba atômica pronta', '#ffe14d'] };
  function soltar(tipo, q) {
    const g = new T.Group(), c = mat(ITENS[tipo][1]); peca(g, geo('Torus', 1.25, .1, 6, 22), mat(ITENS[tipo][1], 1), 0, 0, 0, Math.PI / 2);
    if (tipo === 'escudo') peca(g, geo('Icosahedron', .7), c);
    if (tipo === 'flares') for (const k of [-.5, 0, .5]) peca(g, geo('Tetrahedron', .4), c, k, 0, Math.abs(k));
    if (tipo === 'vida') { peca(g, geo('Box', 1.3, .4, .4), c); peca(g, geo('Box', .4, .4, 1.3), c); }
    if (tipo === 'choque') for (const k of [.35, .75]) peca(g, geo('Torus', k, .1, 6, 20), mat('#c58bff', 1), 0, .1, 0, Math.PI / 2);
    if (tipo === 'exp') for (const k of [-.45, .45]) peca(g, geo('Octahedron', .6), mat('#8dff6a', 1), k, 0, 0);
    if (tipo === 'bomba') { peca(g, geo('Sphere', .6, 10, 8), mat('#2a2f3a')); peca(g, geo('Torus', .6, .12, 6, 16), c); for (const a of [0, 1.57]) peca(g, geo('Box', .9, .08, .5), c, 0, 0, -.7, 0, 0, a); }
    g.position.set(prender(q.x, -limite, limite), 0, q.z); cena.add(g); itens.push({ m: g, tipo });
  }
  // O chefe final solta as 3 peças da fase, e elas voam até o avião
  function soltarPecas(q) {
    for (let i = 0; i < POR_FASE; i++) {
      const n = fase * POR_FASE + i, g = new T.Group(), eixo = new T.Group(), parte = criarParte(n, '#e9b949'), pequena = [2, 6, 7, 9, 10, 11, 12, 13].includes(n);
      parte.position.set(-CENTRO[n][0], n === 12 || n === 13 ? .24 : 0, -CENTRO[n][1]); eixo.add(parte); eixo.scale.setScalar(pequena ? 1.8 : 1.2); g.add(eixo); peca(g, geo('Torus', 1.9, .1, 6, 24), mat('#fff0b8', 1), 0, 0, 0, Math.PI / 2);
      g.position.set(prender(q.x + (i - 1) * 4, -limite, limite), 0, q.z - i * 7); cena.add(g); itens.push({ m: g, tipo: 'peca', nome: PECAS[n] });
    }
  }
  function pegar(it) {
    bip(520, 1300, .35, .07); explodir(it.m.position, '#ffd15c', 12); pontos += 100;
    if (it.tipo === 'peca') { recolhidas++; avisar(`Peça recolhida: ${it.nome}`); return; }
    if (it.tipo === 'escudo') escudo = 3; if (it.tipo === 'flares') estoque.flares = Math.min(5, estoque.flares + 1); if (it.tipo === 'choque') estoque.choques = Math.min(3, estoque.choques + 1); if (it.tipo === 'exp') expDobro = 30; if (it.tipo === 'vida') curar(.35); if (it.tipo === 'bomba') estoque.bombas = Math.min(3, estoque.bombas + 1);
    avisar(ITENS[it.tipo][0]);
  }

  // Poderes ativados pelo jogador
  function usarLaser() { if (estado !== 'jogo' || !poderes.laser || esperaLaser > 0) return; esperaLaser = DURA_LASER + RECARGA_LASER; laser = DURA_LASER; bip(200, 1400, .6, .08, 'sawtooth'); }
  function usarEscudo() { if (estado !== 'jogo' || !poderes.escudo || esperaEscudo > 0) return; esperaEscudo = ESPERA_ESCUDO[poderes.escudo - 1]; refletor = TEMPO_ESCUDO; bip(300, 1100, .6, .08, 'triangle'); }
  function usarFlares() {
    if (!estoque.flares || esperaFlare > 0) return; estoque.flares--; esperaFlare = 7; bip(1200, 300, .4, .05);
    for (let i = 0; i < 6; i++) { const l = i % 2 ? 1 : -1; flares.push({ m: peca(cena, geo('Icosahedron', .35), mat('#ffd15c', 1), aviao.position.x, 0, aviao.position.z), vx: l * (5 + i * 1.6), vz: -4 + i * .8, t: 5 }); }
  }
  // Onda de choque: não machuca ninguém, só apaga os tiros por onde passa
  function usarChoque() { if (estado !== 'jogo' || !estoque.choques) return; estoque.choques--; const m = peca(cena, geo('Torus', 1, .035, 6, 56), vidro('#c58bff', .85), aviao.position.x, 0, aviao.position.z, Math.PI / 2); ondas.push({ m, raio: 1 }); bip(80, 640, .8, .13, 'triangle'); }
  function apagarFeixe() { feixeChefe.visible = miraChefe.visible = false; $('#alerta').hidden = true; }
  function usarBomba() {
    if (estado !== 'jogo' || !estoque.bombas) return; estoque.bombas--; bip(120, 28, 1.6, .16, 'sawtooth');
    tempoCogumelo = 1.8; cogumelo.visible = true; cogumelo.position.set(0, -7, -17);
    for (let i = inimigos.length; i--;) abater(i, true); while (tirosInimigos.length) tirar(tirosInimigos, 0); hordas = []; if (chefe?.acao === 'laser') { chefe.acao = 'varrer'; chefe.ta = 0; apagarFeixe(); }
    if (chefe) ferirChefe(chefe.max * (chefe.blindado ? NUCLEO.bomba : etapa === 2 ? .1 : .3));
  }

  // Ondas
  function criar(tipo, x, z, extra = {}) {
    const m = criarInimigo(tipo); m.position.set(prender(x, -limite, limite), 0, z); cena.add(m);
    const vida = { atirador: 2 + DIF.criaturaVida[fase] * 2, guardiao: 12 + DIF.criaturaVida[fase] * 10 }[tipo] || DIF.criaturaVida[fase];
    const e = { m, tipo, x0: m.position.x, t: Math.random() * 6, vida, pontos: { atirador: 30, guardiao: 250 }[tipo] || 10, tiro: 1, ...extra }; inimigos.push(e); return e;
  }
  function nascer() {
    const tipo = acaso(['bug', 'bug', 'zig', 'atirador', 'cacador', 'cacador'].slice(0, 2 + Math.min(4, fase + etapa))), x = (Math.random() * 2 - 1) * limite, n = tipo === 'bug' && Math.random() < .5 ? 3 : 1;
    for (let i = 0; i < n; i++) criar(tipo, x + (i - (n - 1) / 2) * 2, -48 - i * 1.5);
  }
  // Hordas em formação: andam de lado e depois mergulham uma a uma ou avançam em bloco. n é o tamanho, de 2 a 4
  const grade = (w, h, vale = () => true) => { const l = []; for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) if (vale(a, b)) l.push([a - (w - 1) / 2, (h - 1) / 2 - b]); return l; };
  const FORMAS = {
    v: (n) => grade(n * 2 + 1, n + 1, (a, b) => Math.abs(a - n) === b), triangulo: (n) => grade(n * 2 + 1, n + 1, (a, b) => Math.abs(a - n) <= b && (a - n - b) % 2 === 0),
    quadrado: (n) => grade(n + 2, n + 2, (a, b) => !a || !b || a === n + 1 || b === n + 1), losango: (n) => grade(n * 2 + 1, n * 2 + 1, (a, b) => Math.abs(a - n) + Math.abs(b - n) === n),
    bloco: (n) => grade(n + 2, n), linha: (n) => grade(n + 4, 1), linhas: (n) => grade(n + 3, 2), colunas: (n) => grade(5, n + 2, (a) => a % 2 === 0),
  };
  function horda(forma, n) {
    if (inimigos.length > MAX_CRIATURAS - 15) return;
    const nome = typeof forma === 'string' ? forma : acaso(Object.keys(FORMAS)), lista = FORMAS[nome](n || DIF.tamanho[fase]), meia = Math.max(...lista.map(([a]) => Math.abs(a))), passo = Math.min(1.75, (limite - .6) / meia);
    const h = { x: 0, z: -50, lado: Math.random() < .5 ? -1 : 1, t: 0, solta: 0, borda: Math.max(.3, limite - meia * passo), avanca: ['bloco', 'linha', 'linhas', 'colunas'].includes(nome) }, tipo = `geo${Math.floor(Math.random() * 4)}`;
    lista.forEach(([a, b]) => criar(tipo, a * passo, -50 + b * 1.75, { horda: h, dx: a * passo, dz: b * 1.75, pontos: 15 })); hordas.push(h);
  }
  function moverHordas(dt) {
    for (let i = hordas.length; i--;) {
      const h = hordas[i], g = inimigos.filter((e) => e.horda === h && !e.solto); if (!g.length) { hordas.splice(i, 1); continue; }
      h.t += dt; const parada = chefe ? -27 : -20;
      if (h.z < parada && !(h.avanca && h.t > 3)) h.z = Math.min(parada, h.z + 18 * dt); h.x += h.lado * (4 + fase * .5) * dt; if (Math.abs(h.x) > h.borda) { h.x = Math.sign(h.x) * h.borda; h.lado = -Math.sign(h.x); }
      if (DIF.hordaAtira[fase] && h.z > -34 && (h.tiro = (h.tiro ?? 1) - dt) <= 0) { h.tiro = DIF.hordaAtira[fase]; mirar(acaso(g).m.position, 11 + fase * .4); }
      if (h.t > 3) { if (h.avanca) h.z += (6.5 + fase * .6) * dt; else { h.solta -= dt; if (h.solta <= 0) { h.solta = .55 - fase * .05; const e = acaso(g); e.solto = true; e.ang = 0; e.pausa = .35; } } }
    }
  }

  // Choque de lasers: com os dois feixes alinhados, eles batem de frente no meio do caminho e não acertam ninguém
  let choqueLaser = false, tempoFaisca = 0;
  const lasersSeCruzam = () => laser > 0 && chefe?.acao === 'laser' && chefe.ta >= LASER_CHEFE.aviso && Math.abs(chefe.m.position.x - aviao.position.x) < 2.2 && aviao.position.z > chefe.m.position.z + 5;
  // Todo dano no chefe passa por aqui. A nave-mãe só sofre com o núcleo aberto e com o golpe no centro dela
  let faisca = 0;
  function ferirChefe(n, x = chefe.m.position.x) {
    if (chefe.blindado && (chefe.acao !== 'nucleo' || Math.abs(x - chefe.m.position.x) > 1.7)) { if (performance.now() - faisca > 90) { faisca = performance.now(); explodir({ x, y: .8, z: chefe.m.position.z + 2 }, '#8fd3ff', 2); } return false; }
    chefe.vida -= n; return true;
  }
  // Chefes: escolhem ataques, desviam dos tiros e ficam mais agressivos com metade da vida
  function chamarChefe() {
    const [nome, modelo, vida, cor, ataques] = FASES[fase].chefes[etapa], m = criarChefe(modelo, cor); m.position.set(0, 0, -58); cena.add(m);
    const final = etapa === 2, minis = FASES[fase].chefes, forca = RESISTENCIA * (final ? (minis[0][2] + minis[1][2]) / 2 * FINAL_VIDA * DIF.finalVida[fase] : vida * DIF.miniVida[fase]);
    const alivio = final ? Math.max(.4, 1 - .12 * quedas) : 1; // cada queda tira 12% da vida do chefe final, até 60%
    chefe = { m, vida: forca * alivio, max: forca * alivio, ataques, t: 0, acao: 'chegar', ta: 0, tiro: 1, final, blindado: modelo === 'mae', ciclo: 0, abertura: 0, cria: 4, desvio: 0, descanso: 0, lado: 1, meia: MODELOS[modelo].env * .42 };
    chefe.titulo = `${etapa === 2 ? 'Chefe final' : 'Mini chefe'}: ${nome}`; escrever('#chefe-nome', chefe.titulo); $('#chefe').classList.remove('aberto'); $('#achou').hidden = true; $('#chefe').hidden = false; bip(110, 70, .7, .09, 'sawtooth');
  }
  function moverChefe(dt) {
    const b = chefe, q = b.m.position, p = aviao.position, raiva = b.vida < b.max / 2, ritmo = (raiva ? 1.25 : 1) * DIF.cadencia[fase] * (b.final ? FINAL_TIRO : 1), margem = Math.max(1, limite - b.meia * .5);
    b.t += dt; b.ta += dt; b.tiro -= dt * ritmo; b.descanso -= dt; b.desvio -= dt; let tx = q.x, tz = -18, vel = 7 + fase, alvo = alvoDe(q);
    if (b.blindado) {
      const aberto = b.acao === 'nucleo'; b.abertura += prender((aberto ? 1 : 0) - b.abertura, -4 * dt, 4 * dt); if (!aberto && b.acao !== 'chegar') b.ciclo += dt;
      if (!aberto && b.ciclo > NUCLEO.fechado && b.acao !== 'investida' && b.acao !== 'laser') { b.acao = 'nucleo'; b.ta = b.ciclo = 0; b.tiro = .7; b.onda = 0; missilInimigo(q, -1); missilInimigo(q, 1); bip(180, 1500, .5, .1, 'triangle'); }
      escrever('#chefe-nome', aberto ? `Núcleo aberto! Ataque o centro: ${Math.ceil(NUCLEO.aberto - b.ta)}` : `${b.titulo} (blindado)`); $('#chefe').classList.toggle('aberto', aberto);
    }
    if (b.acao === 'nucleo') {
      // Leques de tiros com uma brecha na frente do núcleo: é por ela que se ataca
      tx = Math.sin(b.t * .6) * margem * .45; tz = -16; vel = 4; if (b.tiro <= 0) { b.tiro = 1.7; b.onda++; for (let i = -8; i <= 8; i++) if (Math.abs(i) > 1) tiroInimigo(q, i * .13 + (b.onda % 2 ? .05 : -.05), 9.5); bip(120, 480, .3, .06, 'sawtooth'); }
      if (b.ta >= NUCLEO.aberto) { bip(700, 120, .4, .08); trocar(); }
    }
    else if (b.acao === 'chegar') { tz = -18; vel = 26; if (q.z > -21) trocar(); }
    else if (b.acao === 'perseguir') { tx = alvo.x + velX * .3; tz = -15; if (b.tiro <= 0) { b.tiro = .75; mirar(q, 13 + fase); } }
    else if (b.acao === 'varrer') { tx = b.lado * margem; vel = 9 + fase; if (Math.abs(q.x - tx) < .5) b.lado *= -1; if (b.tiro <= 0) { b.tiro = 1.25; for (const a of fase ? [-.35, 0, .35] : [-.2, .2]) mirar(q, 11 + fase, a); } }
    else if (b.acao === 'circular') { tx = Math.sin(b.ta * 1.5) * margem; tz = -19 + Math.sin(b.ta * 3) * 4; vel = 13; if (b.tiro <= 0) { b.tiro = 1.7; const n = 8 + fase; for (let i = 0; i < n; i++) tiroInimigo(q, i / n * 6.283 + b.ta, 8 + fase * .5); bip(200, 120, .12, .04); } }
    else if (b.acao === 'misseis') { tx = -Math.sign(alvo.x || 1) * margem * .7; tz = -23; if (b.tiro <= 0) { b.tiro = 2.1; missilInimigo(q, -1); missilInimigo(q, 1); bip(500, 150, .3, .05); } }
    else if (b.acao === 'escolta') { tx = 0; tz = -24; if (!b.chamou) { b.chamou = true; for (const l of [-1, 0, 1]) criar('cacador', q.x + l * 3, q.z - 3); } if (b.tiro <= 0) { b.tiro = 1; mirar(q, 13); } }
    else if (b.acao === 'laser') {
      // Sirene e linha vermelha primeiro; o feixe trava a mira um pouco antes de sair
      const A = LASER_CHEFE.aviso; tz = -18;
      if (b.ta < A) { tx = b.ta < A - .5 ? alvo.x : q.x; vel = 9 + fase; if (b.tiro <= 0) { b.tiro = .3 * ritmo; b.sirene = !b.sirene; bip(b.sirene ? 950 : 620, b.sirene ? 700 : 900, .24, .1); } b.rumo = alvo.x > q.x ? 1 : -1; }
      else { if (!b.disparou) { b.disparou = true; bip(1500, 90, LASER_CHEFE.dura[fase], .11, 'sawtooth'); } tx = q.x + b.rumo * 2; vel = LASER_CHEFE.varre[fase]; if (b.ta > A + LASER_CHEFE.dura[fase]) trocar(); }
    }
    else if (b.acao === 'espiral') { tx = 0; tz = -20; if (b.tiro <= 0) { b.tiro = .3; b.gira = (b.gira || 0) + .42; for (const k of [0, 2.09, 4.19]) tiroInimigo(q, b.gira + k, 8.5 + fase * .4); } }
    else if (b.acao === 'cortina') { tx = Math.sin(b.ta) * margem * .5; tz = -22; if (b.tiro <= 0) { b.tiro = 3.6; const vao = (Math.random() * 1.5 - .75) * limite; for (let x = -limite - 1; x <= limite + 1; x += 1.7) if (Math.abs(x - vao) > 2.6) tiroInimigo({ x, z: q.z }, 0, 9 + fase * .5); bip(160, 90, .3, .05); } }
    else if (b.acao === 'investida') {
      if (b.ta < 1) { tx = alvo.x; tz = -21; vel = 14; b.mx = q.x; b.m.scale.setScalar(1 + Math.abs(Math.sin(b.ta * 16)) * .1); }
      else if (!b.passou) { tx = b.mx; tz = fundo + 2; vel = 24 + fase; if (q.z > fundo) b.passou = true; }
      else { tx = margem * Math.sign(q.x || 1) * -.5; tz = -18; vel = 19; if (q.z < -16) trocar(); }
    }
    // Cria novas criaturas durante a luta
    b.cria -= dt; if (b.cria <= 0 && b.acao !== 'chegar' && b.acao !== 'nucleo') { b.cria = b.final ? 5.5 : 7; if (inimigos.length < (b.final ? 22 : 12)) { if (b.final || fase > 1) horda(null, b.final && fase > 1 ? 3 : 2); else for (const l of [-1, 0, 1]) criar('bug', q.x + l * 2, q.z - 2); bip(140, 260, .25, .05); } }
    // Desvio: percebe tiros vindo na direção dele e sai de lado
    if (!['investida', 'chegar', 'nucleo', 'laser'].includes(b.acao) && b.descanso <= 0) {
      const s = tiros.find((k) => !k.guia && Math.abs(k.m.position.x - q.x) < b.meia && k.m.position.z - q.z > 2 && k.m.position.z - q.z < 9);
      if (s) { b.descanso = 2.6 - fase * .25; b.desvio = .45; b.foge = q.x > margem * .6 ? -1 : q.x < -margem * .6 ? 1 : (s.m.position.x > q.x ? -1 : 1); }
    }
    if (b.desvio > 0 && b.acao !== 'laser') { tx = q.x + b.foge * 4; vel = 12 + fase; }
    const vx = prender((prender(tx, -margem, margem) - q.x) * 3, -vel, vel); q.x += vx * dt; q.z += prender((tz - q.z) * 3, -vel * 1.2, vel * 1.2) * dt;
    b.m.rotation.z += (vx * .05 - b.m.rotation.z) * Math.min(1, dt * 6); b.m.children.forEach((g) => { if (g.name === 'gira') g.rotation.z += dt * 30; if (g.name === 'volta') g.rotation.y += dt * 1.6; if (g.name === 'nucleo') { g.rotation.y += dt * 2.5; g.position.y = .4 + b.abertura * 1.7; g.scale.setScalar((.6 + b.abertura * .5) * (1 + Math.sin(b.t * 9) * .1)); } if (g.name === 'porta') { g.position.x = g.lado * (.95 + b.abertura * 1.9); g.rotation.z = g.lado * -b.abertura * .7; } if (g.name === 'tentaculo') g.position.x = g.x0 + Math.sin(b.t * 4 + g.fase) * g.forca * 2; });
    if (b.acao !== 'investida') { b.m.scale.setScalar(Math.max(1, b.m.scale.x - dt * 2)); if (b.acao !== 'chegar' && b.acao !== 'nucleo' && b.acao !== 'laser' && b.ta > (raiva ? 3 : 4.2)) trocar(); }
    if (Math.abs(q.x - p.x) < b.meia + .6 && Math.abs(q.z - p.z) < 1.9) { if (refletor > 0) ferirChefe(40 * dt, p.x); dano(1.8); }
    // Feixe do chefe
    const mirando = b.acao === 'laser' && b.ta < LASER_CHEFE.aviso, atirandoLaser = b.acao === 'laser' && !mirando, zf = q.z + 2.5, cruza = atirandoLaser && lasersSeCruzam(), meio = (p.z + q.z) / 2, comp = cruza ? meio - zf : 30;
    miraChefe.visible = mirando && Math.floor(b.ta * 10) % 3 !== 0; feixeChefe.visible = atirandoLaser; $('#alerta').hidden = !mirando;
    for (const f of [miraChefe, feixeChefe]) f.position.set(q.x, 0, zf + comp / 2);
    miraChefe.scale.set(.25, 1, comp); feixeChefe.scale.set(1 + Math.sin(b.t * 45) * .12, 1, comp);
    if (cruza) {
      if (!choqueLaser) { avisar('Choque de lasers!'); $('#achou').hidden = false; bip(180, 1700, .5, .1, 'sawtooth'); }
      tempoFaisca -= dt; if (tempoFaisca <= 0) { tempoFaisca = .07; explodir({ x: (p.x + q.x) / 2, y: .3, z: meio }, Math.random() < .5 ? '#ffffff' : '#ffd15c', 4); bip(900 + Math.random() * 500, 500, .06, .025); }
    }
    choqueLaser = cruza;
    if (atirandoLaser && !cruza && p.z > zf && Math.abs(p.x - q.x) < 1.75) { if (refletor > 0) ferirChefe(30 * dt); dano(1, b.final ? LASER_FINAL : LASER_MINI, .4); }
    $('#chefe-vida').value = Math.max(0, b.vida / b.max);
    function trocar() { const o = b.ataques.filter((a) => a !== b.acao); const espera = b.final ? LASER_CHEFE.final[fase] : LASER_CHEFE.mini; b.acao = b.ataques.includes('laser') && b.acao !== 'laser' && b.t - (b.ultimoLaser ?? 0) > espera - 3 ? 'laser' : acaso(o.length ? o : b.ataques); if (b.acao === 'laser') b.ultimoLaser = b.t; b.ta = 0; b.tiro = .5; b.chamou = b.passou = b.disparou = false; }
  }
  function venceuChefe() {
    const q = chefe.m.position.clone(); explodir(q, '#ffd15c', 40); bip(260, 35, .9, .12, 'sawtooth'); cena.remove(chefe.m); chefe = null; apagarFeixe(); $('#chefe').hidden = true; pontos += 300 + etapa * 200; soltarXp(q, (etapa === 2 ? XP.final : XP.mini) * (fase + 1), 12);
    while (tirosInimigos.length) tirar(tirosInimigos, 0); for (let i = inimigos.length; i--;) abater(i, true);
    if (etapa === 2) { coleta = 1; soltarPecas(q); } else { coleta = 2; tempoAviso = 0; t = 0; }
  }
  // Escolha de poder: 3 sorteados, sempre com pelo menos um de ataque e um de defesa quando houver
  let opcoes = [], abriu = 0;
  function sortear() {
    const livres = Object.keys(PODERES).filter((k) => (poderes[k] || 0) < PODERES[k][2].length).sort(() => Math.random() - .5), tres = livres.slice(0, 3);
    for (const tipo of ['Ataque', 'Defesa']) if (tres.length === 3 && !tres.some((k) => PODERES[k][1] === tipo)) { const outro = livres.find((k) => PODERES[k][1] === tipo); if (outro) tres[2] = outro; }
    if (!poderes.multi && fase === 0 && !tres.includes('multi')) tres[0] = 'multi'; // na fase 1 o tiro múltiplo sempre aparece
    return tres;
  }
  let porNivel = false;
  function oferecer(deNivel = false) {
    porNivel = deNivel; if (deNivel) pendentes--;
    opcoes = sortear(); if (!opcoes.length) { curar(1); return seguir(); } // já tem todos: recupera a vida
    estado = 'escolha'; abriu = performance.now();
    $('#opcoes').replaceChildren(...opcoes.map((k, i) => {
      const [nome, tipo, textos] = PODERES[k], n = poderes[k] || 0, b = document.createElement('button'); b.type = 'button'; b.className = 'opcao';
      b.append(...[['span', tipo], ['strong', n ? `${nome}, nível ${n + 1}` : nome], ['span', textos[n]]].map(([e, x]) => Object.assign(document.createElement(e), { textContent: x }))); b.onclick = () => escolher(i); return b;
    }));
    $('#escolha-titulo').textContent = deNivel ? `Nível ${nivel - pendentes}: escolha um poder` : 'Escolha um poder';
    $('#escolha-texto').textContent = deNivel ? `Sua vida máxima subiu para ${maxVida()}, e você está mais forte e mais rápido.` : etapa < 2 ? 'Ele é definitivo: fica com você até o fim da missão.' : 'Prêmio do chefe final. Ele é definitivo e já vale na próxima fase.';
    mostrar('#escolha');
  }
  function escolher(i) {
    const k = opcoes[i]; if (estado !== 'escolha' || !k || performance.now() - abriu < 600) return;
    poderes[k] = (poderes[k] || 0) + 1; bip(400, 1200, .3, .07);
    if (k === 'blindagem') curar(.25); if (k === 'escudo') esperaEscudo = 0; if (k === 'flares') estoque.flares = Math.min(5, estoque.flares + 2); if (k === 'laser') esperaLaser = 0; if (k === 'firewall') carga = CARGA;
    seguir(); if (estado === 'jogo') avisar(`Novo poder: ${PODERES[k][0]}`);
  }
  function seguir() {
    if (porNivel) { invulneravel = Math.max(invulneravel, 1.2); destino = null; estado = 'jogo'; mostrar(null); placar(); return; }
    if (etapa === 2) return concluir();
    prepararEtapa(etapa + 1); invulneravel = 1.5; destino = null; estado = 'jogo'; mostrar(null); placar();
  }
  const listaPoderes = () => Object.keys(poderes).map((k) => PODERES[k][0] + (poderes[k] > 1 ? ` nível ${poderes[k]}` : '')).join(', ');
  function prepararEtapa(n) {
    etapa = n; t = 0; nasce = 1; coleta = 0;
    agenda = Array.from({ length: DIF.hordas[fase] }, (_, i) => [2 + i * 20 / DIF.hordas[fase], () => horda()]); if (n === 1) agenda.push([9, () => criar('guardiao', 0, -48)]); agenda.push([4 + Math.random() * 8, () => soltar('exp', { x: (Math.random() * 1.6 - .8) * limite, z: -45 })]); agenda.push([1.5, () => lembrar(FASES[fase].fatos[n])]); agenda.sort((a, b) => a[0] - b[0]);
  }

  function atualizar(dt) {
    t += dt; invulneravel -= dt; recarga -= dt; missil -= dt; laser -= dt; firewall -= dt; expDobro -= dt; refletor -= dt; esperaEscudo -= dt;
    const p = aviao.position, dx = (teclas.dir ? 1 : 0) - (teclas.esq ? 1 : 0), dz = (teclas.baixo ? 1 : 0) - (teclas.cima ? 1 : 0);
    const veloz = 1 + NIVEL.velocidade * (nivel - 1); let vx = dx * 13 * veloz, vz = dz * 11 * veloz;
    if (dx || dz) destino = null; else if (destino) { vx = prender((destino.x - p.x) * 10, -22, 22); vz = prender((destino.z - p.z) * 10, -22, 22); }
    const x0 = p.x; p.x = prender(p.x + vx * dt, -limite, limite); p.z = prender(p.z + vz * dt, -9, fundo); velX += ((p.x - x0) / dt - velX) * Math.min(1, dt * 6);
    aviao.rotation.z += (-vx * .045 - aviao.rotation.z) * Math.min(1, dt * 9); aviao.visible = invulneravel <= 0 || Math.floor(invulneravel * 12) % 2 === 0; piscarChamas(aviao);

    // Poderes que se renovam sozinhos
    if (poderes.flares && (voltaFlare -= dt) <= 0) { voltaFlare = 18; estoque.flares = Math.min(5, estoque.flares + 1); }
    if (poderes.reparo && vida < maxVida()) curar(.01 * dt);
    esperaLaser -= dt; esperaFlare -= dt;
    if (poderes.firewall && carga >= CARGA && firewall <= 0) { carga = 0; firewall = 9; bip(90, 700, .5, .1, 'sawtooth'); }
    if (estoque.flares && esperaFlare <= 0 && !flares.length) { const perigo = (q, d) => q.z < p.z && Math.hypot(q.x - p.x, q.z - p.z) < d; if (tirosInimigos.some((k) => k.guia && perigo(k.m.position, 14)) || [...tirosInimigos, ...inimigos].filter((k) => perigo(k.m.position, 11)).length >= 4) usarFlares(); }
    // Armas
    if ((atirando || teclas.tiro) && recarga <= 0) {
      recarga = .15 / (1 + .25 * (poderes.cadencia || 0)); bip(900, 420, .06, .018); const n = 1 + (poderes.multi || 0); if (n > 4) for (const [x, abre] of LEQUE) atirar(p.x + x, abre); else for (let i = 0; i < n; i++) atirar(p.x + (i - (n - 1) / 2) * .5, 0);
      for (let i = 0; i < (poderes.drone || 0); i++) atirar(p.x + drones[i].lado * 3.4, 0, .5);
    }
    const perto = () => [...inimigos, ...(chefe ? [chefe] : [])].filter((e) => e.m.position.z > -40 && e.m.position.z < p.z - 1).sort((a, b) => b.m.position.z - a.m.position.z);
    if (poderes.missil && missil <= 0) { const a = perto(), ameaca = tirosInimigos.filter((k) => k.guia).sort((x, y) => y.m.position.z - x.m.position.z)[0]; if (a.length || ameaca) { missil = poderes.missil > 1 ? .85 : 1.7; for (let i = 0; i < 3; i++) tiros.push({ m: peca(cena, geo('Cone', .2, .95, 6), mat('#7fe0b0', 1), p.x, 0, p.z - 2, -Math.PI / 2), ang: (i - 1) * .55, dano: 3 * (1 + .2 * (poderes.dano || 0)) * forcaNivel(), guia: true, alvo: i === 0 && ameaca ? ameaca : a[i % a.length], cacaMissil: i === 0 && !!ameaca, t: 0 }); } }
    feixe.visible = laser > 0; fogo.visible = firewall > 0; bolha.visible = escudo > 0 || refletor > 0; bolha.scale.setScalar(refletor > 0 ? 1.15 + Math.sin(t * 6) * .04 : 1); bolha.material.opacity = refletor > 0 ? .42 : .25; if (refletor > 0 && refletor < 4) bolha.visible = Math.floor(refletor * 6) % 2 === 0; bolha.position.copy(p); campo.visible = !!poderes.reflexo; campo.position.copy(p); fogo.position.copy(p); fogo.rotation.y += dt * 4;
    if (laser > 0) {
      const cruza = lasersSeCruzam(), meio = cruza ? (p.z + chefe.m.position.z) / 2 : 0, l = cruza ? p.z - 2 - meio : p.z + 50; feixe.position.set(p.x, 0, p.z - 2 - l / 2); feixe.scale.set(1 + Math.sin(t * 40) * .15, 1, l);
      for (let i = inimigos.length; i--;) if (Math.abs(inimigos[i].m.position.x - p.x) < 1.2 && inimigos[i].m.position.z < p.z && (!cruza || inimigos[i].m.position.z > meio)) { inimigos[i].vida -= DANO_LASER * dt; if (inimigos[i].vida <= 0) abater(i); }
      if (chefe && !cruza && Math.abs(chefe.m.position.x - p.x) < chefe.meia + .3 && chefe.m.position.z < p.z) ferirChefe(DANO_LASER * .7 * (chefe.blindado ? NUCLEO.laser : 1) * dt, p.x);
    }
    if (firewall > 0) {
      for (let i = inimigos.length; i--;) if (Math.hypot(inimigos[i].m.position.x - p.x, inimigos[i].m.position.z - p.z) < 4.3) { inimigos[i].vida -= 40 * dt; if (inimigos[i].vida <= 0) abater(i); }
      for (let i = tirosInimigos.length; i--;) if (Math.hypot(tirosInimigos[i].m.position.x - p.x, tirosInimigos[i].m.position.z - p.z) < 4.1) tirar(tirosInimigos, i);
      if (chefe && Math.hypot(chefe.m.position.x - p.x, chefe.m.position.z - p.z) < 4 + chefe.meia) ferirChefe(20 * dt, p.x);
    }

    // Drones e bumerangue
    drones.forEach((d, i) => { d.visible = (poderes.drone || 0) > i; d.position.set(p.x + d.lado * 3.4, 0, p.z + 1 + Math.sin(t * 3 + i) * .3); });
    if (poderes.bumerangue && (esperaBumerangue -= dt) <= 0) { const a = perto(); if (a.length) { esperaBumerangue = 2.4; const m = new T.Group(); for (const k of [-1, 1]) peca(m, geo('Box', 1.3, .16, .35), mat('#c9f25f', 1), k * .45, 0, 0, 0, k * .6, 0); m.position.set(p.x, 0, p.z - 2); cena.add(m); bumerangues.push({ m, alvo: a[0], restam: poderes.bumerangue > 1 ? 5 : 3, ja: [], t: 0 }); } }
    for (let i = bumerangues.length; i--;) {
      const b = bumerangues[i], q = b.m.position; b.t += dt; b.m.rotation.y += dt * 18; const vivo = (e) => e && (e === chefe || inimigos.includes(e));
      if (b.restam && !vivo(b.alvo)) b.alvo = perto().filter((e) => !b.ja.includes(e)).sort((x, y) => Math.hypot(x.m.position.x - q.x, x.m.position.z - q.z) - Math.hypot(y.m.position.x - q.x, y.m.position.z - q.z))[0];
      const volta = !b.restam || !b.alvo || b.t > 5, a = volta ? p : b.alvo.m.position, d = Math.hypot(a.x - q.x, a.z - q.z) || 1; q.x += (a.x - q.x) / d * Math.min(d, 27 * dt); q.z += (a.z - q.z) / d * Math.min(d, 27 * dt);
      if (volta) { if (d < 1.2) tirar(bumerangues, i); }
      else if (d < (b.alvo === chefe ? 2 : 1.1)) { const e = b.alvo; b.ja.push(e); b.restam--; b.alvo = null; explodir(q, '#c9f25f', 4); if (e === chefe) ferirChefe(6); else { ferir(e, 4); if (e.vida <= 0) abater(inimigos.indexOf(e)); } }
    }

    // Tiros do avião
    for (let i = tiros.length; i--;) {
      const s = tiros[i], q = s.m.position; let acabou = false;
      if (s.guia) {
        s.t += dt; if (s.alvo !== chefe && !inimigos.includes(s.alvo) && !(s.cacaMissil && tirosInimigos.includes(s.alvo))) { const usados = tiros.filter((k) => k.guia && !k.refletido && k !== s).map((k) => k.alvo), a = perto(); s.alvo = a.find((e) => !usados.includes(e)) || a[0]; }
        if (s.alvo) { const quer = Math.atan2(s.alvo.m.position.x - q.x, q.z - s.alvo.m.position.z), dif = Math.atan2(Math.sin(quer - s.ang), Math.cos(quer - s.ang)); s.ang += prender(dif, -5 * dt, 5 * dt); }
        q.x += Math.sin(s.ang) * MISSIL.nosso * dt; q.z -= Math.cos(s.ang) * MISSIL.nosso * dt; s.m.rotation.z = -s.ang; acabou = s.t > 4;
      } else { q.x += s.vx * dt; q.z -= TIRO_VEL * dt; }
      acabou ||= q.z < -52;
      for (let j = inimigos.length; !acabou && j--;) { const e = inimigos[j], a = e.m.position, h = e.tipo === 'guardiao' ? 1.9 : 1.05; if (Math.abs(a.x - q.x) < h && Math.abs(a.z - q.z) < h + .1) { if (s.furou === e) continue; acabou = s.guia || !poderes.perfura || !!s.furou; s.furou = e; ferir(e, s.dano); if (e.vida <= 0) abater(j); } }
      if (!acabou && (!s.guia || s.cacaMissil)) for (let j = tirosInimigos.length; !acabou && j--;) { const k = tirosInimigos[j]; if (k.guia && Math.hypot(k.m.position.x - q.x, k.m.position.z - q.z) < (s.cacaMissil ? 1.5 : .9)) { acabou = true; explodir(k.m.position, '#ff9f43', 5); tirar(tirosInimigos, j); } }
      if (!acabou && chefe && Math.abs(chefe.m.position.x - q.x) < chefe.meia && Math.abs(chefe.m.position.z - q.z) < 1.8) { acabou = true; if (ferirChefe(s.dano, q.x)) { if (chefe.acao !== 'investida') chefe.m.scale.setScalar(1.05); pontos += 1; } }
      if (acabou) tirar(tiros, i);
    }

    // Ondas e chefe do trecho
    while (!coleta && agenda.length && t > agenda[0][0]) agenda.shift()[1]();
    if (coleta) { if (coleta === 2 ? t > 1 : !itens.some((i) => i.tipo === 'peca') && tempoAviso <= .6) return oferecer(); }
    else if (t < DURACAO) { nasce -= dt; if (nasce <= 0) { nasce = DIF.nascer[fase]; if (inimigos.length < MAX_CRIATURAS) nascer(); } }
    else if (!chefe && (!inimigos.length || t > DURACAO + 9)) chamarChefe();
    moverHordas(dt);
    for (let i = inimigos.length; i--;) {
      const e = inimigos[i], q = e.m.position, v = DIF.criaturaVel[fase], a = alvoDe(q); e.t += dt; e.m.scale.setScalar(Math.max(1, e.m.scale.x - dt * 2));
      if (e.horda && !e.solto) { q.x = prender(e.horda.x + e.dx, -limite, limite); q.z = e.horda.z + e.dz; e.m.rotation.y += dt * 2; }
      else if (e.horda || e.tipo === 'cacador') {
        if (e.pausa > 0) { e.pausa -= dt; e.m.scale.setScalar(1.25); } else {
          const quer = q.z < a.z - 2 ? Math.atan2(a.x - q.x, a.z - q.z) : e.ang || 0; e.ang = (e.ang || 0) + prender(quer - (e.ang || 0), -(1.3 + fase * .15) * dt, (1.3 + fase * .15) * dt);
          q.x += Math.sin(e.ang) * v * 1.2 * dt; q.z += Math.cos(e.ang) * v * 1.2 * dt; if (e.horda) e.m.rotation.x += dt * 8; else e.m.rotation.y = e.ang;
        }
      } else if (e.tipo === 'atirador') {
        // Fica à distância, acompanha de lado, atira e depois vai embora
        e.fica = (e.fica || 0) + dt; q.z += (e.fica < 7 ? prender(-24 + (i % 3) * 3 - q.z, 0, 14) : v) * dt; q.x = prender(q.x + prender(a.x + Math.sin(e.t * 1.7) * 4 - q.x, -4.5, 4.5) * dt, -limite, limite); e.tiro -= dt; if (e.tiro <= 0 && q.z > -36 && q.z < -6) { e.tiro = 2.5 - fase * .13; mirar(q, 13); }
      } else if (e.tipo === 'guardiao') { q.z += (q.z < -20 ? 12 : 1.6) * dt; q.x = Math.sin(e.t * .9) * limite * .8; e.tiro -= dt; if (e.tiro <= 0 && q.z > -30) { e.tiro = 2.2; for (const k of [-.3, .3]) mirar(q, 10, k); } }
      else { if (e.tipo === 'zig') { q.x = prender(e.x0 + Math.sin(e.t * 2.4) * 3, -limite, limite); e.m.rotation.y += dt * 4; } else q.x = prender(e.x0 + Math.sin(e.t * 1.5) * .8, -limite, limite); q.z += v * dt; }
      const h = e.tipo === 'guardiao' ? 2.1 : 1.35; if (refletor > 0 && e.tipo !== 'guardiao' && Math.hypot(q.x - p.x, q.z - p.z) < 3) { abater(i); continue; }
      if (Math.abs(q.x - p.x) < h && Math.abs(q.z - p.z) < h) { dano(1.4); if (e.tipo !== 'guardiao') { explodir(q, '#ffd15c'); tirar(inimigos, i); } } else if (q.z > 13 || Math.abs(q.x) > 24) tirar(inimigos, i);
    }
    for (let i = tirosInimigos.length; i--;) {
      const s = tirosInimigos[i], q = s.m.position, longe = Math.hypot(q.x - p.x, q.z - p.z);
      if (poderes.reflexo && longe < 4.6 && !s.sorteado) { s.sorteado = true; s.volta = Math.random() < .5; }
      if ((refletor > 0 && longe < 3) || s.volta) { const a = chefe || perto()[0]; if (a) tiros.push({ m: peca(cena, geo('Box', .2, .2, .9), mat('#7fd0f5', 1), q.x, 0, q.z), ang: Math.atan2(q.x - p.x, p.z - q.z), dano: 2, guia: true, refletido: true, alvo: a, t: 0 }); tirar(tirosInimigos, i); continue; }
      const dl = dt * DIF.tiroVel[fase] * (limite < 8 ? .82 : 1); let fora = q.z > 13 || Math.abs(q.x) > 30 || q.z < -60;
      if (s.guia) {
        s.t += dt; const a = alvoDe(q); if (s.t < 3.5) { const quer = Math.atan2(a.x - q.x, a.z - q.z), dif = Math.atan2(Math.sin(quer - s.ang), Math.cos(quer - s.ang)); s.ang += prender(dif, -1.7 * dt, 1.7 * dt); }
        q.x += Math.sin(s.ang) * s.vel * dl; q.z += Math.cos(s.ang) * s.vel * dl; s.m.rotation.z = -s.ang; if (a !== p && Math.hypot(a.x - q.x, a.z - q.z) < 1) { explodir(q, '#ff9f43', 6); fora = true; }
      } else { q.x += s.vx * dl; q.z += s.vz * dl; }
      if (Math.abs(q.x - p.x) < .75 && Math.abs(q.z - p.z) < 1.1) { dano(s.guia ? 1.5 : 1); tirar(tirosInimigos, i); } else if (fora) tirar(tirosInimigos, i);
    }
    for (let i = ondas.length; i--;) { const o = ondas[i]; o.raio += 48 * dt; o.m.scale.set(o.raio, o.raio, 6); o.m.material.opacity = Math.max(.1, .9 - o.raio / 62); for (let k = tirosInimigos.length; k--;) if (Math.hypot(tirosInimigos[k].m.position.x - o.m.position.x, tirosInimigos[k].m.position.z - o.m.position.z) < o.raio) { explodir(tirosInimigos[k].m.position, '#c58bff', 1); tirar(tirosInimigos, k); } if (o.raio > 52) tirar(ondas, i); }
    for (let i = flares.length; i--;) { const f = flares[i], q = f.m.position; f.t -= dt; f.vx *= 1 - dt * 1.4; q.x = prender(q.x + f.vx * dt, -limite - 2, limite + 2); q.z += f.vz * dt * .5; f.m.scale.setScalar(.8 + Math.random() * .7); if (f.t <= 0) tirar(flares, i); }
    for (let i = itens.length; i--;) { const it = itens[i], q = it.m.position; q.z += 8.5 * dt; if (it.tipo === 'peca' || poderes.ima) { q.x += prender((p.x - q.x) * 3, -9, 9) * dt; if (q.z > p.z) q.z = p.z; } it.m.children[it.tipo === 'peca' ? 0 : 1].rotation.y += dt * 2; if (Math.hypot(q.x - p.x, q.z - p.z) < 2.5) { pegar(it); tirar(itens, i); } else if (q.z > 13) tirar(itens, i); }
    const alcance = coleta ? 99 : (poderes.ima ? 14 : 5.5) * (1 + .6 * (poderes.radar || 0));
    for (let i = cristais.length; i--;) {
      const k = cristais[i], q = k.m.position, d = Math.hypot(p.x - q.x, p.z - q.z) || 1; k.m.rotation.y += dt * 5;
      if (d < alcance) { const v = Math.min(d, 26 * dt); q.x += (p.x - q.x) / d * v; q.z += (p.z - q.z) / d * v; } else q.z += 4.5 * dt; // bem mais devagar que os tiros
      if (d < 1.3) { ganharXp(k.valor); tirar(cristais, i); } else if (q.z > 13) tirar(cristais, i);
    }
    if (tempoMemoria > 0) { tempoMemoria -= dt; if (tempoMemoria <= 0) $('#memoria').hidden = true; }
    if (tempoAviso > 0) { tempoAviso -= dt; if (tempoAviso <= 0) $('#achou').hidden = true; }
    if (chefe && estado === 'jogo') { moverChefe(dt); if (chefe.vida <= 0 && estado === 'jogo') venceuChefe(); }
    if (estado === 'jogo') { placar(); if (pendentes > 0 && !coleta) oferecer(true); }
  }
  function ambiente(dt) {
    for (const o of cenario) { o.position.z += 13 * dt; if (o.position.z > 18) { o.position.z -= TRECHO * TRECHOS; } }
    for (let i = cacos.length; i--;) { const k = cacos[i]; k.t -= dt; k.m.position.x += k.v[0] * dt; k.m.position.y += k.v[1] * dt; k.m.position.z += k.v[2] * dt; k.m.rotation.x += dt * 9; k.m.scale.setScalar(Math.max(.01, k.t / .6)); if (k.t <= 0) tirar(cacos, i); }
    if (tempoCogumelo > 0) { tempoCogumelo -= dt; const k = 1 - tempoCogumelo / 1.8; cogumelo.scale.setScalar(.2 + Math.min(1, k * 1.6) * 1.1); cogumelo.position.z += 6 * dt; if (tempoCogumelo <= 0) cogumelo.visible = false; }
    if (trofeu.visible) {
      montagem += dt; trofeu.rotation.y += dt * .6;
      miniatura.children.forEach((g, n) => { const k = Math.min(1, Math.max(0, (montagem - .3 - n * .28) / .7)), f = (1 - k) ** 3; g.position.set(CENTRO[n][0] * 3 * f, 5 * f, CENTRO[n][1] * 2 * f); g.visible = k > 0; });
    }
    camera.position.x += (aviao.position.x * .18 - camera.position.x) * Math.min(1, dt * 4);
  }

  // Telas e fluxo
  const TELAS = ['#inicio', '#briefing', '#menu', '#historia', '#escolha', '#poder', '#derrota', '#vitoria', '#descanso'];
  function mostrar(id) {
    TELAS.forEach((x) => { $(x).hidden = x !== id; }); palco.classList.toggle('voando', !id);
    $('#placar').hidden = !!id; if (id) { teclas = {}; atirando = false; $('#memoria').hidden = $('#alerta').hidden = $('#chefe').hidden = $('#achou').hidden = $('#habilidades').hidden = true; if (id === '#derrota') $('#derrota-texto').textContent = `Fase ${fase + 1}, trecho ${etapa + 1} de 3, com ${pontos} pontos. ${noChefe ? `Você volta direto no chefe, com proteção contra ${3 + quedas} golpes.` + (quedas ? ' Ele volta com menos vida.' : '') : 'Você volta neste mesmo trecho.'} Seus poderes e peças continuam com você.`; $(id).scrollTop = 0; $(id).querySelector('h1, h2').focus({ preventScroll: true }); }
    else { tela.focus({ preventScroll: true }); $('#chefe').hidden = !chefe; $('#habilidades').hidden = false; $('#memoria').hidden = tempoMemoria <= 0; }
  }
  function guardar() { try { localStorage.setItem('missao-feitas', JSON.stringify([...feitas])); localStorage.setItem('missao-progresso', JSON.stringify({ poderes, nivel, xp })); } catch { /* sem armazenamento: segue o jogo */ } }
  function comecarFase(n, trecho = 0, direto = false) {
    limpar(); apagarEfeitos(); fase = n; vestir(escolhido()); recarga = missil = laser = firewall = velX = recolhidas = 0; escudo = refletor = esperaBumerangue = 0; invulneravel = 1.5; vida = maxVida(); estoque.flares = Math.max(estoque.flares, 1);
    pontosFase = pontos; trofeu.visible = cogumelo.visible = false; tempoCogumelo = 0; destino = null; aviao.visible = true; aviao.position.set(0, 0, fundo - 1); passo = 0; prepararEtapa(trecho); if (!direto) quedas = 0; if (direto) { t = DURACAO; agenda = []; escudo = 3 + quedas; } montarCenario(n); estado = 'jogo'; mostrar(null); placar();
  }
  function apagarEfeitos() { for (const o of [feixe, fogo, bolha, campo, cogumelo, ...drones]) o.visible = false; tempoCogumelo = 0; }
  const elem = (tag, texto, classe) => { const e = document.createElement(tag); if (texto) e.textContent = texto; if (classe) e.className = classe; return e; };
  const completo = () => feitas.size === FASES.length, proximaFase = () => [1, 2, 3, 4].map((k) => (fase + k) % 5).find((n) => !feitas.has(n));

  // Fim da fase: mostra na hora o conteúdo que ela liberou
  function concluir() {
    limpar(); apagarEfeitos(); feitas.add(fase); guardar(); contarFinal(true);
  }
  function contarFinal(venceu) {
    const f = FASES[fase], prox = proximaFase(); estado = 'poder'; aviao.visible = false;
    $('#poder-nome').textContent = venceu ? `Trecho recuperado: ${f.trecho}` : f.trecho;
    $('#poder-texto').textContent = venceu ? `Fase ${fase + 1}, ${f.nome}, vencida com ${pontos} pontos. Você já recuperou ${feitas.size} de 5 trechos.` : `Você já recuperou este trecho na fase ${fase + 1}, ${f.nome}.`;
    $('#capitulos').replaceChildren(...f.capitulos.map(([titulo, texto, link, rotulo]) => { const d = elem('div'); d.append(elem('h3', titulo), elem('p', texto)); if (link) { const a = elem('a', rotulo); a.href = link; a.target = '_blank'; a.rel = 'noopener'; d.append(a); } return d; }));
    $('#poder-peca').textContent = venceu ? `Peças do troféu: ${PECAS.slice(fase * POR_FASE, (fase + 1) * POR_FASE).join(', ')}.` : '';
    $('#proxima').hidden = prox === undefined; if (prox !== undefined) $('#proxima').textContent = `Ir para a fase ${prox + 1}: ${FASES[prox].nome}`; $('#ir-trofeu').hidden = !completo(); mostrar('#poder');
  }
  function mostrarTrofeu() {
    limpar(); apagarEfeitos(); aviao.visible = false; trofeu.visible = true; montagem = 0; cenario.forEach((o) => cena.remove(o)); cenario = []; estado = 'venceu'; const f = FASES[4]; cena.background.set(f.ceu); cena.fog.color.set(f.ceu); chao.material.color.set(f.chao);
    $('#vitoria-texto').textContent = 'O Ransomware caiu, a chave voltou e meu portfólio está inteiro de novo. As 15 peças viraram o R-Max, e agora você pode voar com ele em qualquer fase. Se você resolve isso, imagina a gente trabalhando junto.'; mostrar('#vitoria');
  }

  // Menu de missões
  function abrirMenu() {
    limpar(); apagarEfeitos(); estado = 'inicio'; fase = 0; trofeu.visible = false; montarCenario(0); vestir('rmax'); aviao.visible = true; aviao.rotation.z = 0; aviao.position.set(limite > 6 ? 5 : 1.5, 0, limite > 6 ? 0 : 5);
    $('#missoes').replaceChildren(...FASES.map((f, n) => { const li = elem('li'), b = elem('button', '', feitas.has(n) ? 'feita' : ''); b.type = 'button'; b.onclick = () => { ligarAudio(); contar(n); }; b.append(elem('strong', `${n + 1}. ${f.nome}`), elem('span', feitas.has(n) ? `Recuperado: ${f.trecho}` : `Trancado: ${f.trecho}`)); li.append(b); return li; }));
    $('#progresso').textContent = completo() ? 'Portfólio inteiro recuperado.' : `Trechos recuperados: ${feitas.size} de 5.`; $('#ver-trofeu').hidden = !completo(); mostrar('#menu');
  }
  // O prêmio de quem vence tudo: voar com o R-Max em qualquer fase
  let comPremio = false;
  const escolhido = () => (comPremio && completo() ? 'rmax' : FASES[fase].aviao);
  function mostrarAviao() { vestir(escolhido()); $('#historia-aviao').textContent = `Seu avião: ${AVIOES[escolhido()]}.`; $('#trocar').hidden = !completo(); $('#trocar').textContent = comPremio ? 'Usar o avião da fase' : 'Usar o R-Max'; }
  // Conta a história da fase antes de decolar
  function contar(n) {
    estado = 'historia'; fase = n; trofeu.visible = false; montarCenario(n); aviao.visible = true; aviao.position.set(limite > 6 ? 5 : 1.5, 0, limite > 6 ? 0 : 5); $('#historia-titulo').textContent = `Fase ${n + 1}: ${FASES[n].nome}`; $('#historia-texto').textContent = FASES[n].historia;
    $('#historia-premio').textContent = `Vença ${FASES[n].chefes[2][0]} para recuperar: ${FASES[n].trecho}.`; $('#reler').hidden = !feitas.has(n); mostrarAviao(); mostrar('#historia');
  }
  function reforcar(n) {
    if (nivel < REFORCO.nivel[n]) { nivel = REFORCO.nivel[n]; xp = 0; }
    const total = () => Object.values(poderes).reduce((a, b) => a + b, 0); while (total() < REFORCO.poderes[n]) { const k = sortear()[0]; if (!k) break; poderes[k] = (poderes[k] || 0) + 1; }
  }
  function pausar() { if (estado === 'jogo') { estado = 'pausa'; $('#descanso-texto').textContent = listaPoderes() ? `Seus poderes: ${listaPoderes()}.` : 'Vença o primeiro mini chefe para escolher um poder.'; mostrar('#descanso'); } }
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
    fundo = retrato ? 3 : 2.6; posicionarTrofeu(retrato);
    limite = Math.min(10, Math.max(3.2, Math.hypot(camera.position.y, camera.position.z - 3) * Math.tan(camera.fov * Math.PI / 360) * camera.aspect - 1.8));
    desenhista.render(cena, camera);
  }

  const TECLA = { ArrowUp: 'cima', w: 'cima', ArrowDown: 'baixo', s: 'baixo', ArrowLeft: 'esq', a: 'esq', ArrowRight: 'dir', d: 'dir', ' ': 'tiro' };
  const qual = (e) => TECLA[e.key] || TECLA[e.key.toLowerCase()];
  addEventListener('keydown', (e) => {
    if (estado === 'escolha' && '123'.includes(e.key)) return escolher(+e.key - 1);
    if (estado !== 'jogo') return;
    if (e.key === 'Escape') return pausar();
    const poder = { x: usarChoque, b: usarBomba, v: usarLaser, c: usarEscudo }[e.key.toLowerCase()]; if (poder && !e.repeat && !e.ctrlKey && !e.metaKey) return poder();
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

  const novo = (p = {}, n = 1, x = 0) => { nivel = n; xp = x; pendentes = 0; expDobro = pontos = carga = esperaLaser = esperaFlare = esperaEscudo = 0; poderes = p; estoque = { flares: 1, bombas: 0, choques: 1 }; };
  $('#comecar').onclick = () => { ligarAudio(); estado = 'inicio'; mostrar('#briefing'); };
  $('#decolar').onclick = abrirMenu;
  $('#voar').onclick = () => { ligarAudio(); pontos = 0; reforcar(fase); comecarFase(fase); };
  $('#trocar').onclick = () => { comPremio = !comPremio; mostrarAviao(); }; $('#reler').onclick = () => contarFinal(false);
  $('#ver-trofeu').onclick = $('#ir-trofeu').onclick = mostrarTrofeu; palco.querySelectorAll('.ir-menu').forEach((b) => { b.onclick = abrirMenu; });
  $('#continuar').onclick = () => { ligarAudio(); abrirMenu(); };
  $('#proxima').onclick = () => contar(proximaFase());
  $('#tentar').onclick = () => { pontos = pontosFase; comecarFase(fase, etapa, noChefe); };
  $('#repetir').onclick = () => { novo(); guardar(); abrirMenu(); };
  $('#voltar').onclick = () => { estado = 'jogo'; antes = performance.now(); mostrar(null); placar(); };
  $('#pausa').onclick = pausar; $('#laser').onclick = usarLaser; $('#refletor').onclick = usarEscudo; $('#bomba').onclick = usarBomba; $('#choque').onclick = usarChoque;
  $('#som').onclick = (e) => { modoSom = (modoSom + 1) % 3; som = modoSom < 2; e.currentTarget.textContent = ['Som ligado', 'Só efeitos', 'Sem som'][modoSom]; };
  document.addEventListener('visibilitychange', () => { if (document.hidden) pausar(); }); addEventListener('blur', pausar);

  try {
    for (const n of JSON.parse(localStorage.getItem('missao-feitas')) || []) if (FASES[n]) feitas.add(n);
    const g = JSON.parse(localStorage.getItem('missao-progresso') || '{}'), p = {}; if (g.poderes?.leque) g.poderes.multi = (+g.poderes.multi || 0) + 1; for (const k of Object.keys(PODERES)) { const n = Math.floor(+g.poderes?.[k]) || 0; if (n > 0) p[k] = Math.min(n, PODERES[k][2].length); }
    const n = prender(Math.floor(+g.nivel) || 1, 1, 99); novo(p, n, prender(+g.xp || 0, 0, META_XP(n) - 1));
  } catch { novo(); }
  if (feitas.size) { $('#continuar').hidden = false; $('#continuar').textContent = 'Continuar a missão'; }
  montarCenario(0); aviao.position.set(limite > 6 ? 5 : 1.5, 0, limite > 6 ? 0 : 5);
  new ResizeObserver(medir).observe(tela); medir(); requestAnimationFrame(quadro);
})();
