import Cadastro from '../support/Pages/Cadastro';
import { faker } from '@faker-js/faker';

describe('Testes de Cadastro', () => {
    beforeEach(() => {
        cy.visit('/');
    });

    it('Deve ir para a página de criação de conta com sucesso', () => {
        const nome = faker.person.firstName();
        const email = faker.internet.email();
        Cadastro.acessarPaginaDeCadastro();
        Cadastro.preencherFormularioDeCadastro(nome, email);
        cy.contains('Enter Account Information').should('be.visible');
    });

    it('Deve exibir erro ao tentar cadastrar com e-mail já existente', function() {
        cy.fixture('usuarios').then((dados) => {
            Cadastro.acessarPaginaDeCadastro();
            Cadastro.preencherFormularioDeCadastro('Usuario Repetido', dados.emailValido);
            Cadastro.validarCadastroComEmailExistente();
        });
    });
});