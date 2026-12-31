import { faker } from '@faker-js/faker'

describe('Testes End To End do fluxo de cadastro e login', () => {
  it('Deve fazer o cadastro e validar o login com o usuário cadastrado', () => {
    const nome = faker.person.fullName()
    const email = faker.internet.email({ provider: 'teste.com' }).toLowerCase()
    const telefone = '11987654321'
    const senha = 'Teste@123'

    cy.visit('register.html')
    cy.preencherCadastro(nome, email, telefone, senha, senha)
    cy.url().should('include', 'dashboard.html')
    cy.get('#user-name').should('contain', nome)

    cy.get('#logout-button').click()
    cy.url().should('include', 'login.html')

    cy.login(email, senha)
    cy.get('#user-name').should('contain', nome)
  })
})
