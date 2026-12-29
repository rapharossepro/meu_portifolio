// Contato: monta a mensagem e abre no e-mail de quem visita o site
const EMAIL = 'rapharosseprofissional@gmail.com';

const formulario = document.querySelector('#formulario');
formulario?.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const dados = new FormData(formulario);
  const corpo = `${dados.get('mensagem')}\n\n${dados.get('nome')}`;
  window.location.href =
    `mailto:${EMAIL}?subject=${encodeURIComponent(dados.get('assunto'))}&body=${encodeURIComponent(corpo)}`;
});

const copiar = document.querySelector('#copiar');
copiar?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    copiar.textContent = 'E-mail copiado';
  } catch {
    copiar.textContent = 'Não foi possível copiar. Selecione o endereço acima.';
  }
  setTimeout(() => { copiar.textContent = 'Copiar e-mail'; }, 3000);
});
