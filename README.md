# Portfólio de Raphael Del Rosse

Site pessoal com minha trajetória, meus projetos e formas de contato.

**Acesse:** https://rapharossepro.github.io/meu_portifolio/

## Páginas

- `index.html`: joguinho de avião pela minha carreira, apresentação e atuação atual
- `sobre.html`: trajetória
- `projetos.html`: projetos
- `jogo.html`: missão 3D com menu de 5 fases; cada uma abre uma parte da história ao ser vencida
- `recrutador.html`: currículo de uma página para quem não quer jogar, com PDF em `curriculo-raphael-del-rosse.pdf` (ao mudar a página, imprima em A4 e troque o PDF)
- `contato.html`: mensagem por e-mail e outros canais

## Como foi feito

HTML e CSS, com JavaScript puro no jogo (`js/jogo.js`) e no contato (`js/script.js`). Os textos e as etapas do jogo ficam no início de `js/jogo.js`. A missão 3D fica em `js/missao.js`, com os textos das fases no início, e usa a biblioteca Three.js, incluída em `js/vendor`. As cores ficam no início de `css/style.css`. A fonte Barlow está na pasta `fonts`, com sua licença.
