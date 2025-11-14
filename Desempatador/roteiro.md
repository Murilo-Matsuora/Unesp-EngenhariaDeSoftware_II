# Construção do Exemplo

### 1) Inicialização

Criar diretório e entrar  `mkdir exemplo-testes` e `cd exemplo-testes`

Iniciar projeto npm `npm init -y`

Configurar cypress `npm install --save-dev cypress`

Instalar http-server `sudo npm install -g http-server`

### 2) Copiar arquivos e iniciar app
`index.html` e `coins.js` 

Iniciar servidor `http-server -p 3000`

### 3) Cypress
Abrir outro terminal e Executar cypress `npx cypress open`

Caminhar (avançar) na GUI

Copiar arquivos 
  `cypress/equiv-5.cy.js` `cypress/equiv-25.cy.js` `cypress/same-coins.cy.js`

Executar cada arquivo na GUI
