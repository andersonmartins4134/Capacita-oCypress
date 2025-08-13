import { ELEMENTS } from './elements';

class Cadastro {
  acessarPaginaDeCadastro() {
    cy.get(ELEMENTS.botaoLoginCadastro).click();
  }

  preencherFormularioDeCadastro(nome, email) {
    cy.get(ELEMENTS.inputNome).type(nome);
    cy.get(ELEMENTS.inputEmail).type(email);
    cy.get(ELEMENTS.botaoSignup).click();
  }

  validarCadastroComEmailExistente() {
    cy.get(ELEMENTS.mensagemEmailExistente).should('be.visible');
  }
}

export default new Cadastro();
