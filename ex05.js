const condicaoDePagamento = document.getElementById("idInPagamento");
const btnCondicao = document.getElementById("idBtVerificar");
const resultado = document.getElementById("idOnResultado");

function btnCondicaoPagamento() {
    const pagamento = Number(condicaoDePagamento.value);
    
    if (pagamento === 1) {
        resultado.innerText = "À vista, dinheiro ou cheque, 10% de desconto";
    }else if (pagamento === 2) {
        resultado.innerText = "À vista,cartão de crédito, 5% de desconto";
    }else if (pagamento === 3) {
        resultado.innerText = "Em duas vezes, preço normal de etiqueta sem juros";
    }else if (pagamento === 4) {
        resultado.innerText = "Em três vezes, preço normal de etiqueta mais juros de 10%";
    }else{
        resultado.innerText = "Condição de pagamento inválida";
    }
}