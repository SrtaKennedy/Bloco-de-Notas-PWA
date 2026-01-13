import { salvarNota, carregarNota } from './storage.js';

const textarea = document.getElementById('note');

// carregar nota ao abrir o app
textarea.value = carregarNota();

// salvar automaticamente enquanto digita
textarea.addEventListener('input', () => {
  salvarNota(textarea.value);
});

const closeBtn = document.getElementById('close');

closeBtn.addEventListener('click', () => {
  const texto = textarea.value.trim();

  if (texto.length > 0) {
    const salvar = confirm('Deseja salvar a nota antes de sair?');

    if (salvar) {
      salvarNota(texto);
    }
  }

  window.close(); // em PWA funciona
});

const minimizeBtn = document.getElementById('minimize');
const windowApp = document.querySelector('.window');

minimizeBtn.addEventListener('click', () => {
  windowApp.style.display = 'none';
});

const TEMA_KEY = 'bloco-notas-tema';

function aplicarTema(tema) {
  document.body.classList.toggle('dark', tema === 'dark');
  localStorage.setItem(TEMA_KEY, tema);
}

const temaSalvo = localStorage.getItem(TEMA_KEY) || 'light';
aplicarTema(temaSalvo);
