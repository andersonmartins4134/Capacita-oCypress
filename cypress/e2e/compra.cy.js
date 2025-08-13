import Cadastro from '../support/Pages/Cadastro';
import Login from '../support/Pages/Login';
import Compra from '../support/Pages/Compra';
import { faker } from '@faker-js/faker';

describe('Testes de Compra', function() {
    beforeEach(function() {
        cy.visit('/');
        cy.fixture('usuarios').then((dados) => {
            this.dados = dados;
            Cadastro.acessarPaginaDeCadastro();
            Login.preencherFormularioDeLogin(this.dados.emailValido, this.dados.senhaValida);
            Login.validarLoginComSucesso();
        });
    });

    it('Deve realizar a compra de um produto com sucesso', function() {
        Compra.adicionarProdutoAoCarrinho();
        Compra.acessarCarrinho();
        Compra.iniciarCheckout();
        Compra.confirmarPedido();
        Compra.preencherDadosDePagamento(
            faker.person.fullName(),
            faker.finance.creditCardNumber(),
            faker.finance.creditCardCVV(),
            '12',
            '2030'
        );
        Compra.finalizarPagamento();
        Compra.validarPedidoConcluidoComSucesso();
    });
});