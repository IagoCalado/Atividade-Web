# 🧠 Quiz Interativo de Programação

Aplicação web desenvolvida com **React + Vite**, que simula um quiz técnico de programação. O usuário responde perguntas, visualiza um resumo completo do desempenho ao final.

---

## 🚀 Tecnologias utilizadas

* React
* Vite
* React Router DOM
* JavaScript 
* CSS

---

## ✨ Funcionalidades

* 📍 Navegação entre páginas (SPA) com React Router
* 📊 Barra de progresso durante o quiz
* 🧾 Resumo final com:
  * Pontuação total
  * Lista de respostas
* 🔄 Reinício do quiz
* ⚠️ Página 404 para rotas inexistentes
* 💾 Dados locais (sem necessidade de API)

---

## 🧩 Estrutura do Projeto

```
src/
│
├── components/
│   ├── AppHeader.jsx
│   ├── PrimaryButton.jsx
│   ├── ProgressBar.jsx
│   ├── QuestionCard.jsx
│   └── ResultSummary.jsx
│
├── data/
│   └── perguntas.js
│
├── pages/
│   ├── Home.jsx
│   └── NotFound.jsx
│   ├── Quiz.jsx
│   ├── Resultado.jsx
│   ├── Sobre.jsx
│
│
├── App.css
├── App.jsx
└── index.css
├── main.jsx
```

---

## 🧠 Lógica do Quiz

1. As perguntas são carregadas de um array local.

2. O estado do quiz é controlado com `useState`:
   * Pergunta atual
   * Resposta selecionada
   * Total de acertos

3. Ao responder:
   * A resposta é validada

4. Ao finalizar:
   * Os dados são enviados para a tela de resultado
   * O usuário visualiza seu desempenho completo

---

## ▶️ Como executar o projeto

### 1. Instalar dependências

```bash
npm install
```

### 2. Rodar o projeto

```bash
npm run dev
```

### 3. Acessar no navegador

```
http://localhost:5173
```

---

## 🎯 Objetivo do projeto

Este projeto foi desenvolvido com foco em:

* Praticar conceitos de **React moderno**
* Trabalhar com **roteamento (React Router)**
* Gerenciamento de estado com hooks
* Estruturação de projetos frontend
* Criar um projeto de **portfólio prático**

---

## 📌 Status

✅ Projeto funcional
🚧 Em evolução (novas funcionalidades podem ser adicionadas)
* 🔐 Autenticação de usuário
* 💾 Persistência com localStorage
* 🌐 Integração com API externa
* ⏱️ Timer por pergunta
* 📈 Ranking de pontuação
* 🎯 Níveis de dificuldade
