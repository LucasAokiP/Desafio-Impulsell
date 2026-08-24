# 🎯 Mini CRM de Leads - Desafio Impulsell

Este repositório contém a minha solução para o desafio técnico de Desenvolvedor da Impulsell. O projeto consiste em um Mini CRM projetado para ajudar o time comercial a visualizar, buscar, filtrar e registrar contatos com leads gerados por campanhas de marketing.

A solução foi dividida em duas partes simples e funcionais: uma API em Node.js (com persistência em memória) e uma interface reativa construída com React e Vite.

## 🚀 Tecnologias Utilizadas

**Frontend:**

- React (via Vite) para componentização e reatividade rápida.
- TailwindCSS (v3) para estilização ágil e responsiva sem arquivos CSS complexos.
- JavaScript puro.

**Backend:**

- Node.js com Express para criação da API REST.
- Armazenamento em memória (array) conforme exigido, sem necessidade de banco de dados.
- Jest e Supertest para testes automatizados de integração.

---

## ⚙️ Como Executar o Projeto

Para testar a aplicação localmente, você precisará de dois terminais rodando simultaneamente (um para a API e outro para a interface).

### 1. Rodando o Backend (API)

Abra um terminal, acesse a pasta do backend, instale as dependências e inicie o servidor:

```bash
cd backend
npm install
node index.js
```
