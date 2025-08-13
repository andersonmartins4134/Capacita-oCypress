import { ELEMENTS } from './elements';

class Compra {
    adicionarProdutoAoCarrinho() {
        cy.get(ELEMENTS.botaoAdicionarAoCarrinho).first().click();
    }

    acessarCarrinho() {
        cy.get(ELEMENTS.linkVerCarrinho).click();
    }

    iniciarCheckout() {
        cy.get(ELEMENTS.botaoProceedToCheckout).click();
    }

    confirmarPedido() {
        cy.get(ELEMENTS.botaoPlaceOrder).click();
    }

    preencherDadosDePagamento(nome, numero, cvc, mes, ano) {
        cy.get(ELEMENTS.inputNomeNoCartao).type(nome);
        cy.get(ELEMENTS.inputNumeroDoCartao).type(numero);
        cy.get(ELEMENTS.inputCVC).type(cvc);
        cy.get(ELEMENTS.inputMesExpiracao).type(mes);
        cy.get(ELEMENTS.inputAnoExpiracao).type(ano);
    }

    finalizarPagamento() {
        cy.get(ELEMENTS.botaoPagarEConfirmar).click();
    }

    validarPedidoConcluidoComSucesso() {
        cy.get(ELEMENTS.mensagemPedidoRealizado).should('be.visible');
    }
}

export default new Compra();