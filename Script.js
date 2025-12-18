function calcularIMC() {

    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);
    let classificacao = document.getElementById("classificacao");
    let imc = peso / (altura * altura);

    if (imc < 18.5) {
        classificacao.textContent = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao.textContent = "Peso normal";
    } else if (imc < 30) {
        classificacao.textContent = "Sobrepeso";
    } else {
        classificacao.textContent = "Obesidade";
    }

    document.getElementById("calculo").textContent = "Valor final: " + imc.toFixed(2);
}


