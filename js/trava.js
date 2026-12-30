// Cada fase vencida na missão libera um trecho desta página
const fasesVencidas = () => { try { return new Set(JSON.parse(localStorage.getItem('missao-feitas')) || []); } catch { return new Set(); } };

function atualizarTrechos() {
  const feitas = fasesVencidas();
  for (const t of document.querySelectorAll('.trecho')) {
    const aberto = feitas.has(Number(t.dataset.fase) - 1);
    t.classList.toggle('trancado', !aberto);
    t.querySelector('.conteudo').hidden = !aberto;
    t.querySelector('.cadeado')?.remove();
    if (!aberto) {
      const p = document.createElement('p');
      p.className = 'cadeado';
      p.textContent = `Trancado pelo Ransomware. Vença a fase ${t.dataset.fase}, ${t.dataset.tema}, para recuperar este trecho.`;
      t.append(p);
    }
  }
  const completo = feitas.size === 5;
  document.querySelector('#situacao').textContent = completo ? 'Mundo salvo e portfólio completo. Obrigado por jogar!' : `Você recuperou ${feitas.size} de 5 trechos.`;
  document.querySelector('#acoes-trava').hidden = completo;
}
addEventListener('storage', atualizarTrechos);
atualizarTrechos();
if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
