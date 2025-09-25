const valor = document.getElementById("idInValor");
const moeda = document.getElementById("idInMoeda");
const resultado = document.getElementById("idOnResultado");
const btnMoeda = document.getElementById("btnMoeda");

function btnConversaoDeMoeda() {
    const v = Number(valor.value);
    const m = moeda.value.toLowerCase();
    if(m === "dolar"|| m === "dólar"){
        resultado.innerText = "O valor de R$ "+v+" convertido para Dólar é "+(v / 5.25).toFixed(2)+" $";
    }else if(m === "libra"){
        resultado.innerText = "O valor de R$ "+v+" convertido para Libra Esterlina é "+(v / 5.58).toFixed(2)+" €";
    }else if(m === "euro"){
        resultado.innerText = "O valor de R$ "+v+" convertido para Euro é "+(v / 6.34).toFixed(2)+" £";
    }else{
        resultado.innerText = "Moeda inválida";
    }

}