# 🎯 Mini CRM de Leads - Desafio Impulsell

Este repositório contém a minha solução para o desafio técnico de Desenvolvedor da Impulsell. O projeto consiste em um Mini CRM projetado para ajudar o time comercial a visualizar, buscar, filtrar e registrar contatos com leads gerados por campanhas de marketing.

A solução foi dividida em duas partes simples e funcionais: uma API em Node.js (com persistência em memória) e uma interface reativa construída com React e Vite.

![Tela principal do Mini CRM de Leads](frontend/assets/image.png)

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

A API fica disponível em `http://localhost:3001`.

### 2. Rodando o Frontend (Interface)

Com a API rodando, abra outro terminal na raiz do projeto:

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5173` no navegador.

### 3. Rodando os Testes

```bash
cd backend
npm test
```

Os testes verificam a rota de registro de contato: a atualização do lead e o erro 404 para um lead inexistente.

---

## 🔌 Rotas da API

| Método | Rota                 | Descrição                                                   |
| ------ | -------------------- | ----------------------------------------------------------- |
| GET    | `/leads`             | Lista todos os leads                                        |
| PATCH  | `/leads/:id/contact` | Marca o lead como contatado e registra a data e a hora      |

> Os dados são fictícios e ficam em memória: ao reiniciar a API, as alterações são perdidas.
