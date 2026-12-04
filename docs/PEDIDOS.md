
## BIBLIOTECA-SERVIDOR
o nosso projeto é o backend em Node.js com Express. Inclua as dependências essenciais: express, cors e dotenv(necessario para ler variáveis de ambiente no deploy).


package.json: inclua o script "start": "node server.js", fundamental para a publicação na nuvem.


.gitignore: você deve ignorar as pastas node_modules/ e o arquivo .env(para evitar o vazamento de segredos, o que descontaria pontos da rubrica)


arquivo principal(server.js): crie a aplicação Express configurada com os middlewares cors e  express.json().


.env.example: me de um arquivo de exemplo com a variável PORT


A porta da aplicação deve escutar process.env.PORT || 3000, garantindo compatibilidade com plataformas de deploy como o render

## BIBLIOTECA-SITE
arquivos a serem criados:
crie o arquivo index.html com arquivos de apoio como style.css para estilos e script.js para lógica do front end


navegação e estrutura do index.html:
inclua o titulo da biblioteca ( Biblioteca da Associação de Moradores do Jardim das Acácias ) no cabeçalho, crie uma barra de navegaçãou ou menu contendo os links para as paginas mapeadas no plano ( livro.html, lista_livro.html, emprestimo.html e lista_emprestimo.html)


vínculos: a tag  tem que conectar o arquivo CSS no  e a tag  carregue o arquivo JavaScript ao final do 


## etapa 3:
## BACKEND
contexto: o projeto backend já possui servidor Express, MongoDB configurado


tarefa: agora deve ser constrúido o modelo de coleção de livros e rotas CRUD para cadastrar, listar, buscar por ID, editar e excluir ( get / livros, post / livros, delete / livros/:id, put / livros/:id, get / livros/:id)


restrições: entidade livros: titulo(obrigatorio, string), autor(obrigatorio, string)
os campos obrigatorios devem ser validados no backend e retornar status http 400 se estiverem ausentes
nao criar pacotes, arquivos ou pastas não solicitados


pronto quando: Resposta 201 ao criar um livro com sucesso
.
Resposta 200 ao listar, buscar por ID ou editar
.
Resposta 400 com mensagem de erro clara ao tentar cadastrar ou editar sem um campo obrigatório
.
Resposta 404 ("não encontrado") quando um ID inexistente ou inválido for buscado, editado ou excluído, sem derrubar a aplicação


FRONTEND
contexto: temos que fazer o front end da entidade livros


tarefa: deve fazer as quatro operações  do CRUD ( listar, cadastrar, editar e excluir com confirmação ) para a entidade de livros, os campos sao titulo(obrigatorio) e autor(obrigatorio)


restrições: nao crie pastas, não adicione campos extras que não foram planejados e não utilize bibliotecas externas de terceiros


pronto quando:a listagem deve consumir a URL pública do Render( https://biblioteca-servidor-igor.onrender.com/livros ), a exclusão deve pedir confirmação do usuário antes de disparar o DELETE, a edição via PUT deve alterar o mesmo registro sem duplicá-lo. Caso que deve falhar: tentar enviar o formulário com o título ou autor em branco deve receber a resposta com status HTTP 400 do servidor e exibir uma mensagem de erro clara na tela para o usuario, sem travar a aplicação




## etapa 4:
## BACKEND
contexto: criação da segunda entidade (emprestimos) no backend

tarefa: criar o modelo Mongoose ( Livro / Emprestimo ) e das rotas CRUD ( GET, POST, PUT, DELETE ) em /emprestimos, Campos: livro_id (obrigatorio, id do livro), nome_leitor(obrigatorio), telefone_leitor(opcional), data_emprestimo(obrigatório, AAAA-MM-DD), data_prevista_devolução(obrigatório, AAAA-MM-DD) e data_devolucao(opcional/vazio enquanto estiver em aberto)
validações de campos obrigatórios(retornando status 400) e checagem de ID válido/inexistente(retornando status 404)

restrições: não alterar as rotas existentes de livros, não criar pastas desnecessárias e manter a convenção de datas em AAAA-MM-DD

pronto quando: as rotas devem funcionar e responder com os códigos de status HTTP corretos:

- POST em /emprestimos com dados completos retorna 201;
- GET em /emprestimos e /emprestimos/:id retorna 200;
- PUT em /emprestimos/:id com dados válidos retorna 200;
- DELETE em /emprestimos/:id com sucesso retorna 200;
- Tentativa de POST ou PUT sem campos obrigatórios retorna status 400 com mensagem clara;
- Consulta, edição ou exclusão de ID inexistente ou inválido retorna status 404.

## FRONTEND
contexto: criação da interface gráfica para a entidade emprestimos


tarefa: construir as operações CRUD ( listar, cadastrar, editar e excluir com confirmação ) para empréstimos


importante: o formulario deve ter um campo de seleção() para escolher o livro, cujas opções devem ser alimentadas dinamicamente consumindo a rota GET /livros do backend


campos: livro_id (obrigatorio, via select), nome_leitor(obrigatorio), telefone_leitor (opcional), data_emprestimo(obrigatorio, AAAA-MM-DD) e  data_prevista_devolucao(obrigatório, AAAA-MM-DD)


restrições: não criar pastas, não utilizar bibliotecas externas de terceiros e não alterar a interface/CRUD já existente de livros


pronto quando: a listagem consuma a URL pública do RENDER
(https://biblioteca-servidor-igor.onrender.com/emprestimos)


a exclusão peça confirmação do usuário antes do DELETE


a edição via PUT altere o mesmo registro sem duplicá-lo


caso de falha(obrigatorio): tentar enviar o formulário com campos obrigatórios vazios receba a resposta HTTP 400 do servidor  e exiba uma mensagem de erro clara na tela, sem travar a aplicação




---
## REGRA DE NEGÓCIO

Repositório: biblioteca-servidor
Branch: feat/regra-negocio-emprestimo
Pedido:
contexto: implementação da regra de negócio na rota POST /emprestimos no repositório biblioteca-servidor.

tarefa: adicionar a validação de disponibilidade de livro na rota POST /emprestimos. Antes de salvar o registro, verificar na coleção de empréstimos se já existe um empréstimo em aberto para o livro_id informado. A busca deve localizar registros onde livro_id seja igual ao req.body.livro_id e o campo data_devolucao esteja em aberto (usando $or para checar null, string vazia "" ou campo inexistente $exists: false). Se encontrar um empréstimo em aberto, recusar o cadastro e responder com status HTTP 400 e a mensagem JSON: { "mensagem": "Este livro já está emprestado e não possui data de devolução" }.

restrições: não criar novos arquivos ou pastas, não alterar outras rotas ou a entidade de livros e não instalar pacotes externos.

pronto quando: tentar cadastrar um novo empréstimo para um livro que já possui um empréstimo em aberto recuse com status HTTP 400 e exiba a mensagem clara de erro, sem salvar no banco de dados.

---

Repositório: biblioteca-site
Branch: feat/tratamento-erro-emprestimo
Pedido:
contexto: alteração no formulário/script de cadastro de empréstimos do repositório front end (biblioteca)

tarefa: verifique se a resposta da requisição POST /emprestimos não foi bem-sucedida (if (!resposta.ok)). Se o servidor retornar status de erro (como HTTP 400), a função deve capturar a mensagem JSON enviada pela API e exibi-la através de um alert(), interrompendo o fluxo e impedindo que a tabela seja atualizada como se tivesse dado certo.

restrições: não deve ser criado novos arquivos ou pastas, nem instaladas bibliotecas externas ou alteradas outras telas do sistema.

pronto quando: o teste do caso que deve falhar (tentar cadastrar um empréstimo para um livro que já está emprestado) deve disparar o alert() na tela com a mensagem vinda do backend ("Este livro já está emprestado e não possui data de devolução"), sem fechar o formulário e sem salvar registro na tabela.
