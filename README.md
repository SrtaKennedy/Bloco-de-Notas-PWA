# 📝 Bloco de Notas – PWA

Aplicativo de **Bloco de Notas pessoal** desenvolvido como **Progressive Web App (PWA)**, com foco em aprendizado prático, arquitetura web moderna e simulação de um aplicativo desktop.

Este projeto **não tem objetivo comercial**. Ele foi criado como estudo, experimento e base para uma futura migração para **Electron**.

---

## 🎯 Objetivo do Projeto

- Criar um aplicativo **100% autoral**
- Simular o comportamento de um app desktop
- Explorar **PWA + IndexedDB + Service Workers**
- Trabalhar persistência local, tema, modais e menus
- Servir como **modelo visual e estrutural** para versão futura em Electron

---

## Preview

<div align="center" width="150" height="150">
    
  https://github.com/user-attachments/assets/3c416fb3-3a29-4a09-9cfa-828957eabad8
  
</div>


## 🧱 Tecnologias Utilizadas

- **HTML5** – Estrutura da aplicação
- **CSS3** – Estilização, temas e layout
- **JavaScript (Vanilla)** – Lógica da aplicação
- **Vite** – Bundler e servidor de desenvolvimento
- **PWA** – Manifest + Service Worker
- **IndexedDB** – Persistência local das notas
- **LocalStorage** – Persistência de tema (dark/light)

---

## 📦 Funcionalidades Implementadas

### ✍️ Bloco de Notas
- Criar nova nota
- Editar conteúdo
- Salvar notas localmente
- Abrir notas salvas
- Persistência mesmo após fechar o app

### 💾 Persistência
- **IndexedDB** para armazenamento das notas
- IDs automáticos
- Busca e listagem de todas as notas salvas

### 🎨 Interface
- Tema **Light / Dark**
- Paleta personalizada (rosa pastel, bege e preto)
- Layout responsivo
- Janela simulada (estilo desktop)

### 🪟 Comportamento de Janela (simulado)
- Minimizar janela
- Ocultar/mostrar interface
- Modal de confirmação ao sair com alterações

### 📂 Menu Superior
- Arquivo
  - Novo
  - Abrir
  - Salvar
  - Sair
- Ajuda
  - Sobre o aplicativo

### ℹ️ Sobre
- Informações do app
- Autoria
- Licença livre
- Código aberto

---

## 📱 PWA

- Manifest configurado
- Ícones personalizados
- Aplicativo instalável
- Funciona offline (estrutura pronta)
- Executa em modo standalone

---

## 📁 Estrutura de Pastas

```
├─ public
│  ├─ icons
│  ├─ manifest.json
│  └─ service-worker.js
│
├─ src
│  ├─ css
│  │  ├─ style.css
│  │  └─ themes.css
│  ├─ js
│  │  └─ app.js
│  ├─ db.js
│  └─ main.js
│
├─ index.html
├─ package.json
└─ README.md
```

---

## ⚠️ Limitações Conhecidas (Importante)

Este projeto **atingiu o limite natural de um PWA no Windows**.

Mesmo com todas as configurações corretas:

- ❌ Não é possível controlar a barra de título nativa
- ❌ `window.close()` não funciona como app real
- ❌ Visual ainda depende do Chromium
- ❌ Comportamento de minimizar/fechar é apenas simulado

➡️ **Isso não é erro de implementação**, e sim **limitação da tecnologia PWA no desktop Windows**.

---

## 🧠 Aprendizados Importantes

- Funcionamento real do **IndexedDB**
- Diferença prática entre **PWA x App Desktop**
- Uso correto de Service Workers
- Gerenciamento de estado (`isDirty`)
- Separação de responsabilidades
- Organização de código para futura migração

---

## 🐞 Erros Encontrados e Correções

### ❌ Erro: `Evaluating the object store's key path yielded a value that is not a valid key`

**Causa:** tentativa de salvar objeto com `id: null`

✅ **Correção:**
- Remover `id` manual
- Deixar o `autoIncrement` do IndexedDB gerar o ID

---

### ❌ Erro: Notas não apareciam ao abrir

**Causa:** banco não inicializado antes das operações

✅ **Correção:**
- Garantir `await openDB()` antes de qualquer acesso

---

### ❌ Erro: App instalado mas visual não mudava

**Causa:** expectativa incorreta sobre comportamento de PWA

✅ **Correção:**
- Entendimento das limitações reais do PWA no desktop

---

## 🔮 Próximos Passos

Este projeto **será usado como base** para:

- 🔄 Migração para **Electron**
- 🪟 Janela nativa real
- 📁 Acesso ao sistema de arquivos
- 💾 Salvamento direto em disco
- 📦 Geração de `.exe`

➡️ **Todo o HTML, CSS e JS será reaproveitado.**

---

## 📜 Licença

Este projeto é **livre e de código aberto**.

Você pode estudar, modificar e reutilizar.

---

## 💬 Observação Final

Este PWA cumpriu exatamente seu papel:

> Ser um laboratório de aprendizado e um protótipo funcional.

O próximo passo é natural:

🚀 **Electron.**

Sem desperdício, sem retrabalho, sem arrependimento.

---

## 👩‍💻 Autora

<div align="center">

  **RuthellenPJ**

<p>

<i>Projeto desenvolvido para aprendizado, portfólio e evolução técnica.</i>

</p>

</div>


