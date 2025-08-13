import { ELEMENTS } from './elements';

class Login {
  preencherFormularioDeLogin(email, senha) {
    cy.get(ELEMENTS.inputEmailLogin).type(email);
    cy.get(ELEMENTS.inputSenhaLogin).type(senha);
    cy.get(ELEMENTS.botaoLogin).click();
  }

  validarLoginComSucesso() {
    cy.get(ELEMENTS.iconeUsuarioLogado).should('be.visible');
  }

  validarLoginComFalha() {
    cy.get(ELEMENTS.mensagemErroLogin).should('be.visible');
  }
}

export default new Login();
