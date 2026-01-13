const STORAGE_KEY = 'bloco-notas-conteudo';

export function salvarNota(texto) {
  localStorage.setItem(STORAGE_KEY, texto);
}

export function carregarNota() {
  return localStorage.getItem(STORAGE_KEY) || '';
}

export function limparNota() {
  localStorage.removeItem(STORAGE_KEY);
}

