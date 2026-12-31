# Portfólio interativo de Raphael Del Rosse

Um portfólio que você joga. Em vez de ler um currículo, a pessoa pilota aviões em 3D e recupera minha história, fase por fase.

**Jogue:** https://rapharossepro.github.io/meu_portifolio/

**Sem tempo de jogar?** https://rapharossepro.github.io/meu_portifolio/recrutador.html

## A premissa

O mundo caiu em produção. Um Ransomware trancou meu portfólio e fugiu com a chave, numa sexta-feira, às 17h59. Para ler o que está trancado, é preciso vencer 5 fases. Cada uma tem um tema da minha carreira e abre um trecho do portfólio.

| Fase | Tema | Cenário | Trecho liberado |
|---|---|---|---|
| 1 | Infraestrutura | Data center | Minha história |
| 2 | AWS | Acima das nuvens | Nuvem e mentoria |
| 3 | DevOps | Porto de contêineres | Projetos |
| 4 | Redes | Cidade à noite | Onde eu atuo |
| 5 | Cibersegurança | Base protegida por um firewall | Próximo destino e contato |

## Como funciona

- **Menu de missões:** dá para começar por qualquer fase. Quem entra numa fase avançada recebe nível e poderes extras.
- **Fases:** cada uma tem 3 trechos, com hordas em formação, 2 mini chefes e 1 chefe final. A dificuldade sobe a cada fase.
- **Níveis:** os inimigos soltam cristais de experiência. Subir de nível aumenta a vida, o dano e a velocidade.
- **Poderes:** a cada nível e a cada chefe, o jogador escolhe 1 entre 3 poderes sorteados. Eles se somam.
- **Lasers:** o jogador pode liberar um laser de 10 segundos, que recarrega em 50, e muitos chefes também têm o deles, sempre com sirene antes. Se os dois feixes se alinham, batem de frente e ninguém se machuca.
- **Último chefe:** o Ransomware só sofre dano quando abre o núcleo para atacar.
- **Aviões:** um por fase: quatro caças e, na última, um bombardeiro stealth. Os chefes finais soltam as 15 peças do R-Max, que viram o troféu e liberam esse caça para qualquer fase.
- **Progresso:** fica salvo no navegador de quem joga.

### Controles

| Ação | Teclado e mouse | Celular |
|---|---|---|
| Voar | Setas, WASD ou mouse | Arrastar o dedo |
| Atirar | Espaço ou clique | Automático ao tocar |
| Laser, escudo, onda de choque e bomba | V, C, X e B | Botões na tela |
| Pausar | Esc | Botão Pausar |

## Como foi criado

A ideia, a história, as regras e os testes são meus. O código foi escrito com a ajuda do Claude, uma inteligência artificial da Anthropic, em um processo de conversa: eu pedia uma mudança, jogava, dizia o que sentia e ajustávamos de novo.

- **Tecnologia:** HTML, CSS e JavaScript puro, sem etapa de build. Os gráficos usam a biblioteca [Three.js](https://threejs.org/), incluída no projeto.
- **Modelos 3D:** aviões, chefes e cenários são montados por código, com formas geométricas simples. Não há modelos prontos.
- **Música e efeitos:** a trilha é original, e o navegador gera tudo na hora com a Web Audio API. Não há arquivos de áudio.
- **Hospedagem:** GitHub Pages.

## Estrutura

| Arquivo | O que faz |
|---|---|
| `index.html` | A missão: abertura, menu e jogo |
| `portfolio.html` | O portfólio, com os trechos trancados ou abertos |
| `recrutador.html` | Currículo direto, sem precisar jogar |
| `curriculo-raphael-del-rosse.pdf` | Versão em PDF do modo recrutador |
| `js/missao.js` | O jogo. Textos, poderes e dificuldade ficam no início |
| `js/trava.js` | Abre os trechos conforme as fases vencidas |
| `js/script.js` | Formulário de contato |
| `css/style.css` | Visual. As cores ficam no início |

`sobre.html`, `projetos.html`, `contato.html` e `jogo.html` só levam os links antigos para as páginas novas.

Ao mudar o CSS ou o JavaScript, aumente o número `?v=` nas páginas para os visitantes receberem a versão nova. Ao mudar o modo recrutador, imprima a página em A4 e troque o PDF.

## Créditos

Three.js (licença MIT) e fonte Barlow (licença OFL), com as licenças incluídas no projeto. Os aviões são desenhos próprios e simplificados. Alguns se inspiram em aviões reais, sem relação com seus fabricantes.
