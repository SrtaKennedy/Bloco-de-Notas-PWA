import './css/style.css'
import './js/app.js'

import { openDB, saveNote, getAllNotes } from './db.js';
const textarea = document.getElementById('note');
const menuSalvar = document.getElementById('menu-salvar');
const menuAbrir = document.getElementById('menu-abrir');
const openModal = document.getElementById('open-modal');
const notesList = document.getElementById('notes-list');
const closeOpenModal = document.getElementById('close-open-modal');
const toggleThemeBtn = document.getElementById('toggle-theme');
const menuNovo = document.getElementById('menu-novo');
const closeBtn = document.getElementById('close');
const minimizeBtn = document.getElementById('minimize');
const menuSobre = document.getElementById('menu-sobre');
const aboutModal = document.getElementById('about-modal');
const closeAbout = document.getElementById('close-about');
const menuSair = document.getElementById('menu-sair');

menuSair.addEventListener('click', async () => {
  if (isDirty) {
    const choice = confirm('Deseja salvar as alterações antes de sair?');
    if (choice) {
      await handleSave();
    }
  }

  window.close();
});


menuSobre.addEventListener('click', () => {
  aboutModal.classList.remove('hidden');
});

closeAbout.addEventListener('click', () => {
  aboutModal.classList.add('hidden');
});


minimizeBtn.addEventListener('click', () => {
  document.querySelector('.window').classList.add('minimized');
});


closeBtn.addEventListener('click', async () => {
  if (isDirty) {
    const choice = confirm(
      'Deseja salvar as alterações antes de sair?'
    );

    if (choice) {
      await handleSave();
    }
  }

  window.close();
});


function newNote() {
  if (isDirty) {
    const confirmDiscard = confirm(
      'Você tem alterações não salvas. Deseja descartá-las?'
    );
    if (!confirmDiscard) return;
  }

  currentNote = {
    title: 'Sem título',
    content: '',
    updatedAt: new Date()
  };

  textarea.value = '';
  isDirty = false;
}

menuNovo.addEventListener('click', newNote);

textarea.addEventListener('input', () => {
  isDirty = true;
});


function applyTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  toggleThemeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', theme);
}

function toggleTheme() {
  const isDark = document.body.classList.contains('dark');
  applyTheme(isDark ? 'light' : 'dark');
}

toggleThemeBtn.addEventListener('click', toggleTheme);


menuAbrir.addEventListener('click', async () => {
  notesList.innerHTML = '';

  const notes = await getAllNotes();

  if (notes.length === 0) {
    notesList.innerHTML = '<li>Nenhuma nota salva</li>';
  }

  notes.forEach(note => {
    const li = document.createElement('li');
    li.textContent = note.title;

    li.addEventListener('click', () => {
      loadNote(note);
      openModal.classList.add('hidden');
    });

    notesList.appendChild(li);
  });

  openModal.classList.remove('hidden');
});

function loadNote(note) {
  currentNote = note;
  textarea.value = note.content;
  isDirty = false;
}

closeOpenModal.addEventListener('click', () => {
  openModal.classList.add('hidden');
});


await openDB();

const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);


let currentNote = {
  title: 'Sem título',
  content: '',
  updatedAt: new Date()
};

let isDirty = false; // isDirty indica que mudou e ainda não salvou

async function handleSave() {
  currentNote.content = textarea.value;
  const content = textarea.value;
  currentNote.updatedAt = new Date();

  if (!currentNote.title || currentNote.title === 'Sem título') {
    const title = prompt('Nome da nota:');
    if (!title) return;
    currentNote.title = title;
  }

  console.log('SALVANDO NOTA:', content);
  await saveNote(currentNote);
  isDirty = false;
}

menuSalvar.addEventListener('click', handleSave);



// Código modificado mas vou deixar comentado por enquanto (descomentado no momento):
window.addEventListener('beforeunload', (e) => {
  if (!isDirty) return;

  e.preventDefault();
  e.returnValue = '';
});

const notes = await getAllNotes();
console.log(notes);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js');
  });
}



