const valorBaseDoCarro =document.getElementById("idInValorCarro");
const btnCalcular = document.getElementById("btnCalculo");
const resultado = document.getElementById("idOnResultado");
const arCondicionado = document.getElementById("idInAr");
const pinturaMetalizada = document.getElementById("idInPintura");
const vidro = document.getElementById("idInVidro");
const direcao = document.getElementById("idInDirecao");


function calcularPreco() {
       let valorFinal = Number(valorBaseDoCarro.value); 
        let detalhes = []; 

    if (arCondicionado.checked) {
        valorFinal += 3000;
        detalhes.push("Ar condicionado: R$ 3.000");
    }
    if (pinturaMetalizada.checked) {
        valorFinal += 1500;
        detalhes.push("Pintura Metálica: R$ 1.500");
    }
    if (vidro.checked) {
        valorFinal += 2000;
        detalhes.push("Vidro Elétrico: R$ 2.000");
    }
    if (direcao.checked) {
        valorFinal += 2500;
        detalhes.push("Direção Hidráulica: R$ 2.500");
    }

    
    detalhes.push("----------------");
    detalhes.push("Valor base: R$ " + Number(valorBaseDoCarro.value).toLocaleString("pt-BR"));
    detalhes.push("Valor final: R$ " + valorFinal.toLocaleString("pt-BR"));

    
    resultado.innerText = detalhes.join("\n");
}

btnCalcular.addEventListener("click", calcularPreco);