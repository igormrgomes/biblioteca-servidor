# Auditoria do Sistema — Biblioteca

## Item 1: Campos obrigatórios
- **O que foi feito:** Tentativa de cadastrar livros e empréstimos com campos vazios.
- **Como foi conferido:** Acessei o site público no Netlify em janela anônima e enviei os formulários incompletos.
- **Resultado obtido:** O sistema exibiu um `alert()` e impediu o cadastro.

## Item 2: Empréstimo de livro ocupado
- **O que foi feito:** Tentei emprestar um livro que já estava emprestado.
- **Como foi conferido:** Acessei o site público no Netlify em janela anônima e tentei cadastrar outro empréstimo para o mesmo livro.
- **Resultado obtido:** O sistema retornou HTTP 400 e impediu o cadastro duplicado.

## Item 3: Devolução e novo empréstimo
- **O que foi feito:** Registrei a devolução de um livro e tentei emprestá-lo novamente.
- **Como foi conferido:** Acessei o site público no Netlify em janela anônima, preenchi a data de devolução e cadastrei outro empréstimo.
- **Resultado obtido:** O sistema permitiu um novo empréstimo do livro.

## Item 4: Filtro de empréstimos
- **O que foi feito:** Testei o filtro "Apenas em aberto".
- **Como foi conferido:** Acessei o site público no Netlify em janela anônima e ativei o filtro.
- **Resultado obtido:** O sistema exibiu somente empréstimos sem data de devolução.

## Item 5: Exclusão de livro emprestado
- **O que foi feito:** Excluí um livro com empréstimo registrado.
- **Como foi conferido:** Acessei o site público no Netlify em janela anônima, excluí o livro e consultei os empréstimos.
- **Resultado obtido:** A listagem continuou funcionando e exibiu "Livro não encontrado".

## Item 6: ID inexistente
- **O que foi feito:** Consultei um ID inexistente.
- **Como foi conferido:** Acessei a API pública e realizei uma requisição utilizando um ID inválido.
- **Resultado obtido:** A API retornou HTTP 404 sem interromper o servidor.

## Item 7: Atualização da interface
- **O que foi feito:** Testei a atualização dos dados após operações.
- **Como foi conferido:** Acessei o site público no Netlify em janela anônima e realizei cadastros, edições e exclusões.
- **Resultado obtido:** Os formulários e as tabelas foram atualizados corretamente.

## Item 8: Cadastro de livro
- **O que foi feito:** Cadastrei um novo livro.
- **Como foi conferido:** Acessei o site público no Netlify em janela anônima, preenchi os campos e salvei.
- **Resultado obtido:** O livro apareceu na listagem.

## Item 9: Edição de livro
- **O que foi feito:** Editei um livro existente.
- **Como foi conferido:** Acessei o site público no Netlify em janela anônima, alterei suas informações e salvei.
- **Resultado obtido:** O registro foi atualizado sem duplicação.

## Item 10: Exclusão de empréstimo
- **O que foi feito:** Excluí um empréstimo existente.
- **Como foi conferido:** Acessei o site público no Netlify em janela anônima, cliquei em excluir e confirmei.
- **Resultado obtido:** O empréstimo foi removido da listagem.