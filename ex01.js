const numero = document.getElementById("idInNumero");
const btnQuadrado = document.getElementById("btnQuadradoPerfeito");
const resultado = document.getElementById("idOnResultado");

function verificarQuadradoPerfeito(){
    const num1 = Number(numero.value);
    let num = Number(numero.value);
    num = Math.sqrt(num);
    if(num % 1 == 0) {
        resultado.innerText = "O número " + num1 +  " é Quadrado Perfeito, porque a raiz quadrada de " + num1 + " é " + num + " x " + num;
    }else{
        resultado.innerText = "O número " +num1+"  não é Quadrado Perfeito";
    }
}
btnQuadradoPerfeito.addEventListener("click", verificarQuadradoPerfeito);