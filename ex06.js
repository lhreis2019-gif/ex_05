const combustivel = document.getElementById("idCombustivel");
const litros = document.getElementById("idInLitros");
const btnCalculo = document.getElementById("idBtnCalcular");
const resultado = document.getElementById("idOnResultado");
function btnCalcular(){
    const tipoCombustivel = combustivel.value; // já vem como texto
    let quantidadeLitros = Number(litros.value);
    let saida;

    if(tipoCombustivel === "alcool"){
        saida = quantidadeLitros * 4.90;
}else if(tipoCombustivel === "gasolina"){
        saida = quantidadeLitros * 5.30;
}else if(tipoCombustivel === "diesel"){
        saida = quantidadeLitros * 5.00;
}
    resultado.innerText = "O total a pagar é R$ "+saida;
}
