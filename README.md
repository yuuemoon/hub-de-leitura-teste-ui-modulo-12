# Hub de Leitura — Automação de UI (Módulo 12)

Exercício do curso de Engenharia de Qualidade de Software da EBAC: fluxo
end-to-end de cadastro e login de um novo usuário na aplicação Hub de Leitura.

## Cenário automatizado

Em um único teste, o Cypress:

1. Acessa a página de cadastro.
2. Preenche o formulário com dados fictícios, incluindo nome e e-mail gerados pelo Faker.
3. Envia o formulário e valida o acesso ao dashboard e o nome cadastrado.
4. Sai da conta, pois o sistema autentica automaticamente após o cadastro.
5. Realiza o login com o mesmo e-mail e a mesma senha.
6. Valida que o dashboard exibe o nome do usuário recém-cadastrado.

O teste utiliza comandos customizados (`cy.preencherCadastro()` e `cy.login()`)
e exclusivamente o ambiente local.

## Pré-requisitos

- Node.js e npm.
- Git.
- Hub de Leitura integrado configurado e rodando em `http://localhost:3000/`.

## Como executar

No terminal da aplicação Hub de Leitura integrado:

```bash
npm start
```

Mantenha o servidor aberto. Em outro terminal, na pasta deste repositório:

```bash
npm ci
npm test
```

Para acompanhar o teste pela interface do Cypress:

```bash
npm run test:open
```

Selecione E2E Testing, Electron e `end-to-end.cy.js`.

## Estrutura

```text
cypress/
  e2e/
    end-to-end.cy.js
  support/
    commands.js
    e2e.js
cypress.config.js
package.json
package-lock.json
```

Referência: exercício do módulo 12 e projeto-base
[hub-de-leitura-teste-ui-task](https://github.com/EBAC-QE/hub-de-leitura-teste-ui-task).
