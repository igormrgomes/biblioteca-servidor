ETAPA 2:

BIBLIOTECA-SERVIDOR
Servidor Express configurado para deploy:


package.json e package-lock.json: dependências express, cors, dotenv e script start.
server.js: configura CORS, express.json() e a porta process.env.PORT || 3000.
.gitignore: ignora node_modules/ e .env.
.env.example: exemplo com PORT=3000.

IA precisa

Validada a inicialização com npm start; o servidor respondeu. A raiz retorna 404 porque ainda não há rotas definidas. A instalação terminou sem vulnerabilidades reportadas.

BIBLIOTECA-SITE
Criado o início do site na pasta biblioteca-site, separada do backend conforme o plano:

index.html: cabeçalho com o nome da biblioteca, navegação e acesso rápido às áreas do sistema. O CSS está vinculado no <head> e o JavaScript ao final do <body>.
style.css: estilos responsivos.
script.js: menu móvel e indicação da página ativa na navegação.
Verifiquei a sintaxe do JavaScript e os vínculos dos arquivos e links. As páginas de destino (livro.html, lista_livro.html, emprestimo.html e lista_emprestimo.html) ainda precisam ser criadas.



ETAPA 3: 

 Conclusão do Backend da Entidade Livros

- **O que foi feito:** Finalização e testes locais da API REST para a entidade `livros` (rotas `POST`, `GET`, `PUT` e `DELETE` com validação de campos obrigatórios e tratamento do erro 404 para IDs inexistentes). Publicação e sincronização do backend no Render com o banco de dados MongoDB Atlas.
- **Erros e Dificuldades Enfrentadas:**
  1. *Erro de Autenticação (`bad auth` - 8000) no Atlas:* Ocorreu devido a caracteres na senha do banco de dados. Foi resolvido criando um novo usuário simples de banco de dados no painel do MongoDB Atlas e atualizando o `.env` local.
  2. *Erro de escuta de porta no Render (`Port scan timeout` / `Cannot GET`):* Ocorreu porque a variável de ambiente `MONGODB_URI` ainda não havia sido configurada no painel de *Environment Variables* do Render. Após o cadastro da variável e realização do deploy manual, o servidor abriu a porta com sucesso.
  3. *Susto na interface do VS Code:* Ocorreu um cancelamento de prompt no chat que pareceu apagar o código, mas a integridade dos arquivos foi confirmada e recuperada via Git (`git restore .` e histórico do repositório).
- **Como foi resolvido:** Ajuste manual de credenciais no Atlas e no Render, validação local com comandos `curl` e atualização da branch `main` via `git push`.
- **Próximos passos:** Iniciar a criação da branch de frontend (`biblioteca`) para desenvolver a interface gráfica da entidade de livros.


Conclusão do Frontend dos Livros

## Conclusão do Frontend e Validação da Entidade Livros

- **O que foi feito:** 
  - Criação e integração da interface gráfica no frontend (`index.html`, `script.js`, `style.css`) conectada à URL pública da API do backend no Render (`https://biblioteca-servidor-igor.onrender.com/livros`) [1, 3].
  - Validação das quatro operações do CRUD no site público hospedado no Netlify: cadastro, listagem, edição via `PUT` no mesmo registro e exclusão com confirmação [2].
  - Testes do caso de falha obrigatorio: envio de formulário com campos em branco (`titulo` ou `autor`) capturado com status HTTP 400 e exibição de mensagem clara na tela, sem quebrar a aplicação [2].
  - Registro das respostas recebidas da cliente (Antônia): confirmação de exemplar único por título, prazo de devolução de 7 dias e bloqueio de novos empréstimos em caso de atraso (sem aplicação de multa).

- **Erros e Dificuldades Enfrentadas:**
  1. *Integração com a API Pública:* Necessidade de garantir que o frontend fizesse requisições corretas para o Render consumindo o endpoint `/livros` [3].
  2. *Tratamento do Erro 400:* Garantir que a interface tratasse a resposta de falha do servidor ao submeter campos obrigatórios vazios sem recarregar a página ou travar a execução do script [2].

- **Como foi resolvido:**
  - Leitura prévia do *diff* de alterações fornecido pelo Copilot antes da aceitação do código [4].
  - Execução de testes práticos de sucesso e de falha em janela anônima no navegador acessando a URL pública do Netlify [2, 5].

- **Próximos passos:** 
  - Atualização do `docs/PLANO.md` com as novas regras de negócio confirmadas pela cliente.
  - Início da **Etapa 4**: Desenvolvimento do backend e frontend da segunda entidade (`emprestimos`), incluindo o filtro de empréstimos em aberto e a regra de negócio [6, 7].


  ## Backend da Entidade Empréstimos e Validação das Rotas CRUD

- **O que foi feito:**
  - Criação do modelo Mongoose (`models/Emprestimo.js`) e das rotas CRUD (`routes/emprestimos.js`) para a entidade de empréstimos (`/emprestimos`), suportando as operações `GET`, `POST`, `PUT` e `DELETE`.
  - Implementação das validações dos campos obrigatórios (`livro_id`, `nome_leitor`, `data_emprestimo`, `data_prevista_devolucao`), formato de data `AAAA-MM-DD` e verificação da existência de IDs válidos e livros associados no MongoDB.
  - Testes práticos via requisições HTTP (`curl`) cobrindo cenários de sucesso (status 201 para `POST` e 200 para `GET`, `PUT` e `DELETE`) e casos de falha obrigatórios (status 400 para campos ausentes/inválidos e status 404 para IDs inexistentes).
  - Integrado o código da branch `feat/backend-emprestimos` na branch `main` e publicado no GitHub para deploy automático no Render.

- **Erros e Dificuldades Enfrentadas:**
  1. *Divergência de Nomenclatura com Acentuação:* O backend gerou a validação manual do formulário utilizando a palavra acentuada (`data_prevista_devolução`), o que fazia as requisições com a chave sem acento (`data_prevista_devolucao`) falharem com erro HTTP 400.
  2. *Cache do Servidor em Execução:* Após salvar as correções nos arquivos, o processo do Node.js mantinha o código antigo em memória até ser reiniciado manualmente.

- **Como foi resolvido:**
  - Padronização rigorosa de todas as referências ao campo para `data_prevista_devolucao` (sem caracteres especiais) no schema do Mongoose e nas rotas.
  - Encerramento do processo do Node no terminal (`kill`/`taskkill`) e reinicialização do servidor (`node server.js`), permitindo a validação completa de todos os testes locais com sucesso.

- **Próximos passos:**
  - Conectar o frontend (`biblioteca`) ao backend público do Render para a construção da interface gráfica de **Empréstimos**.
  - Implementar o vínculo de seleção de livros vindo da API, a exibição do título do livro na tabela e o filtro para empréstimos em aberto.

  ## Frontend da Entidade Empréstimos e Integração com a API

- **O que foi feito:**
  - Desenvolvimento da interface gráfica do CRUD de empréstimos nos arquivos `index.html`, `script.js` e `style.css`.
  - Integração do formulário com a rota `GET /livros` da API pública no Render (`https://biblioteca-servidor-igor.onrender.com/livros`), alimentando dinamicamente o campo `<select>` para seleção do livro.
  - Implementação das operações de listagem (`GET`), cadastro (`POST`), edição (`PUT` no mesmo registro) e exclusão com confirmação (`DELETE`).
  - Tratamento do erro HTTP 400 retornado pelo backend ao enviar o formulário com campos obrigatórios vazios, exibindo mensagem amigável na tela sem travar a aplicação.
  - Testes do fluxo completo realizados com sucesso no site público hospedado no Netlify em janela anônima.

- **Erros e Dificuldades Enfrentadas:**
  1. *Carregamento Dinâmico do Select:* Garantir que a lista de livros fosse buscada da API e estivesse disponível no menu suspenso do formulário no momento correto.
  2. *Preservação da Tela de Livros:* Assegurar que a criação dos seletores e scripts de empréstimos não alterasse o funcionamento ou o layout da tela de livros já concluída.

- **Como foi resolvido:**
  - Revisão atenta do *diff* de alterações gerado pela IA antes de aceitar o código, garantindo que o CRUD de livros permanecesse intacto.
  - Execução de requisição `fetch` assíncrona para buscar os livros cadastrados na API pública e popular dinamicamente as opções do `<select>`.

- **Próximos passos:**
  - Avançar para o **Bloco 2 da Etapa 4**: Cruzamento de dados para exibir o **título do livro** na tabela de empréstimos em vez de exibir o ID/código.



  ### Finalização da Etapa 4 e Regra de Negócio

- **O que foi feito:** Finalização da segunda entidade (empréstimos), cruzamento de dados para exibição do título do livro na tabela, implementação do filtro de empréstimos em aberto e aplicação da regra de negócio de disponibilidade de livros no backend com tratamento de erro no frontend.
- **O erro da IA:** Na primeira tentativa de aplicar a verificação da regra de negócio, o Copilot falhou silenciosamente na consulta ao banco MongoDB. Ele permitiu o cadastro de empréstimos duplicados para o mesmo livro (retornando status 201 Created em vez de 400 Bad Request) por não tratar adequadamente a comparação do ID do livro e as variações do status do campo `data_devolucao` (valores `null`, string vazia `""` ou campo inexistente).
- **Como percebi o erro:** Ao executar o teste prático do "caso que deve falhar" (tentando realizar dois empréstimos seguidos do mesmo livro sem preencher a data de devolução), observei que o sistema aceitava o registro normalmente e duplicava a linha na tabela sem barrar o cadastro.
- **Como foi corrigido:** O pedido ao Copilot foi refatorado para criar o middleware `validarLivroDisponivel` utilizando o operador `$or` na busca do Mongoose. Além disso, ajustou-se a função de submit no frontend para tratar o bloco `if (!resposta.ok)` e exibir o `alert()` com a mensagem enviada pelo backend.
- **Status do Mínimo:** Mínimo da rubrica congelado, 100% testado e publicado no Render e no Netlify.
