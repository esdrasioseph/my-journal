# My Journal

Um diário pessoal na web. Cada usuário cria sua conta, escreve como foi o dia e revisita suas memórias filtrando pela emoção sentida: feliz, ok, com raiva, triste ou de coração partido.

🔗 **Demo:** https://my-journal-five-theta.vercel.app
💻 **Código:** https://github.com/esdrasioseph/my-journal

> A primeira abertura pode demorar alguns segundos: a API roda num plano gratuito e "acorda" no primeiro acesso.

## Preview

![Print da tela](./images/preview.png)

## Sobre o projeto

O My Journal nasceu como um projeto de estudos com uma exigência simples: ser algo que faria sentido usar de verdade, não apenas um exercício de curso. A ideia original era filtrar os registros por categoria (trabalho, estudos, lazer), mas esse desenho deixava o app com cara de bloco de notas. A troca das categorias por emoções foi a decisão de produto mais importante do projeto: é assim que os dias ficam na memória — "aquele dia feliz", "aquele dia difícil" — e o filtro passou a refletir isso.

## Funcionalidades

- Cadastro e login com autenticação JWT e senha protegida com hash Argon2
- Criar, editar e excluir registros do diário
- Filtro de registros por emoção (Happy, Okay, Angry, Sad, Heartbroken)
- Registros isolados por usuário: cada conta acessa apenas os próprios registros, com o isolamento aplicado em todas as consultas da API
- Edição de perfil, incluindo troca de senha

## Stack

**Frontend:** React 19, TypeScript, Vite, React Router, Axios, Tailwind CSS + daisyUI

**Backend:** Node.js, Express 5, TypeScript, MongoDB com Mongoose, JWT, Argon2

**Deploy:** Vercel (frontend), Render (API) e MongoDB Atlas (banco de dados)

## Como rodar localmente

Pré-requisitos: Node.js 22.18+ e um MongoDB (local ou uma conta gratuita no Atlas).

```bash
# backend
cd backend
npm install
cp .env.example .env   # preencher DATABASE_URL e JWT_SECRET
npm run dev

# frontend (em outro terminal)
cd frontend
npm install
cp .env.example .env   # VITE_API_URL apontando para a API
npm run dev
```

| Variável        | Onde     | Descrição                                     |
| --------------- | -------- | --------------------------------------------- |
| `DATABASE_URL`  | backend  | Connection string do MongoDB                  |
| `JWT_SECRET`    | backend  | Segredo que assina os tokens de login         |
| `CLIENT_ORIGIN` | backend  | Origem do frontend liberada no CORS           |
| `PORT`          | backend  | Porta da API (em produção, o provedor define) |
| `VITE_API_URL`  | frontend | URL pública da API                            |

## Aprendizados do desenvolvimento

O projeto foi construído em etapas: primeiro o frontend, com os dados salvos no navegador; depois a API; por fim, a integração dos dois. No caminho, ficaram lições práticas sobre APIs REST, proteção de rotas com middleware de autenticação e armazenamento seguro de senhas. Além disso, foram praticados conceitos fundamentais de React, como componentes, hooks, gerenciamento de estado, props e tipagem dos componentes com Typescript.

---

Desenvolvido por [Esdras Ioseph Brandão](https://github.com/esdrasioseph), estudante de Análise e Desenvolvimento de Sistemas.
