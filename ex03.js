const ladoA = document.getElementById("idInLadoA");
const ladoB = document.getElementById("idInladoB"); 
const ladoC = document.getElementById("idInLadoC");
const saida1 = document.getElementById("saida1");
const resultado = document.getElementById("idOnResultado");
const btnTriangulo = document.getElementById("btnTriangulo");

function btnCalcularTriangulo() {
    const a = Number(ladoA.value);
    const b = Number(ladoB.value);
    const c = Number(ladoC.value);

    if ((a + b > c) && (a + c > b) && (b + c > a)) {
        saida1.innerText = "Os lados" + a + " " + b + " " + c + " formam um triângulo.";

        if (a === b && b === c) {
            resultado.innerText = "O Triângulo é Equilátero";
        } else if (a === b || a === c || b === c) {
            resultado.innerText = "O Triângulo é Isósceles";
        } else {
            resultado.innerText = "O Triângulo é Escaleno";
        }
    } else {
        saida1.innerText = "Os lados" + a + " " + b + " " + c + " não formam um triângulo.";
        resultado.innerText = "";
    }
}


