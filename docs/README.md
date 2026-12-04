# Biblioteca Comunitária — Jardim das Acácias

Sistema de gestão desenvolvido para os voluntários da biblioteca comunitária da Associação de Moradores do Jardim das Acácias. A aplicação permite controlar o acervo de livros e o fluxo de empréstimos e devoluções de forma simples e rápida.

## Links Públicos do Projeto
- **Frontend (Site):** https://biblioteca-site.netlify.app
- **Backend (Servidor):** https://biblioteca-servidor-igor.onrender.com

## Funcionalidades do Sistema
- **Gestão de Livros:** Cadastro, listagem, edição e exclusão de livros com validação de campos obrigatórios.
- **Gestão de Empréstimos:** Controle de empréstimos vinculados aos livros cadastrados.
- **Listagem Legível e Filtros:** Exibição do título do livro na tabela de empréstimos e filtro por empréstimos "Apenas em aberto".
- **Regra de Negócio de Disponibilidade:** Bloqueio automático via API (HTTP 400) para tentativas de empréstimo de livros que já possuem pendência em aberto.

## O que ficou fora do escopo
- **Autenticação e Login:** O módulo de Login foi cortado do escopo para garantir o congelamento do mínimo obrigatório e a estabilidade das funcionalidades principais da rubrica.

## Como Rodar o Projeto Localmente

### Pré-requisitos
- Node.js instalado (v18 ou superior)
- Banco de dados MongoDB (local ou MongoDB Atlas)

### Passo a Passo
1. Clone o repositório:
   ```bash
   git clone [suspicious link removed]
   cd biblioteca-servidor


 ## Instale as dependências:
npm install


## Crie um arquivo .env na raiz do projeto contendo as seguintes variáveis (utilize suas próprias credenciais):
PORT=3000
MONGODB_URI=sua_string_de_conexao_mongodb


## Inicie o servidor:
node server.js



## Tecnologias Utilizadas
Node.js e Express (Backend)
MongoDB e Mongoose (Banco de Dados)
HTML5, CSS3 e JavaScript (Frontend)



Após atualizar e commitar o `README.md` na `main`, confirme se não há segredos ou senhas no código e se o `git status` está limpo [6]. Quando estiver pronto, me avise para darmos início à nossa **Defesa Simulada do Dia 10**!
