Frontend Mobile — Gerenciador de Gamers (React Native / Expo)

Aplicativo mobile desenvolvido em React Native com Expo que consome uma API REST hospedada no Render para realizar o gerenciamento completo de gamers (CRUD: cadastrar, listar, buscar por nome, editar e excluir).

Links do Projeto

API em produção (Backend no Render): https://backend-fullstack1.onrender.com/gamers

Funcionalidades

Listagem de gamers (GET /gamers): exibe todos os gamers cadastrados com nome, e-mail, idade e ID, além de suportar atualização ao puxar a lista para baixo (pull-to-refresh).

Busca por nome: filtra localmente a lista de gamers carregados pelo termo digitado.

Cadastro (POST /gamers): permite cadastrar um novo gamer informando nome (obrigatório), e-mail (obrigatório) e idade (opcional).

Edição (GET /gamers/:id e PUT /gamers/:id): busca os dados atualizados do registro selecionado, preenche o formulário e salva as alterações.

Exclusão (DELETE /gamers/:id): remove o registro da base de dados após confirmação em alerta nativo.

Tecnologias Utilizadas

React Native (0.88.1)

React (19.3.0)

Expo (~58.1.0)

JavaScript (ES6+)

Fetch API

Estrutura do Projeto

├── App.js        # Lógica principal, integração com a API REST e componentes de interface
├── styles.js     # Folha de estilos separada (StyleSheet)
├── index.js      # Ponto de entrada e registro do componente raiz no Expo
├── app.json      # Configurações do projeto Expo (ícones, orientação, plataformas)
├── package.json  # Dependências e scripts de execução
└── README.md     # Documentação do projeto


Pré-requisitos

Node.js instalado na máquina

Aplicativo Expo Go instalado no celular (Android ou iOS) ou um emulador Android/iOS configurado

Como rodar o projeto localmente

Clone o repositório e acesse a pasta:

git clone <URL-DO-SEU-REPOSITORIO>
cd frontend-fullstack-mobile-main


Instale as dependências:

npm install


Inicie o servidor de desenvolvimento do Expo:

npx expo start


(Caso esteja em uma rede Wi-Fi com bloqueio de firewall, utilize npx expo start --tunnel)

Abra o aplicativo:

No celular: abra o aplicativo Expo Go e escaneie o QR Code exibido no terminal.

No emulador Android: pressione a no terminal (ou execute npm run android).

No simulador iOS: pressione i no terminal (ou execute npm run ios).

No navegador: pressione w no terminal (ou execute npm run web).

Observação: Como o backend está hospedado no plano gratuito do Render, a primeira requisição pode levar cerca de 30 a 50 segundos caso o servidor esteja em modo de suspensão. Basta aguardar ou puxar a lista para baixo para atualizar.
