import Cadastro from '../support/Pages/Cadastro';
import Login from '../support/Pages/Login';

describe('Testes de Login', function() {
    beforeEach(function() {
        cy.visit('/');
        Cadastro.acessarPaginaDeCadastro();
        cy.fixture('usuarios').then((dados) => {
            this.dados = dados;
        });
    });

    it('Deve realizar login com sucesso', function() {
        Login.preencherFormularioDeLogin(this.dados.emailValido, this.dados.senhaValida);
        Login.validarLoginComSucesso();
    });

    it('Deve exibir erro ao logar com credenciais inválidas', function() {
        Login.preencherFormularioDeLogin(this.dados.emailInvalido, this.dados.senhaInvalida);
        Login.validarLoginComFalha();
    });
});