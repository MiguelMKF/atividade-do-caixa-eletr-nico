// Caixa Eletrônico
window.onload = function() {
    var valor = parseInt(prompt("Digite o valor em reais:"));
    var notas = [100, 50, 20, 10, 5, 2, 1];
    var resultado = "";
    notas.forEach(function(nota) {
        var qtd = Math.floor(valor / nota);
        if (qtd > 0) {
            resultado += `Notas de ${nota}: ${qtd}<br>`;
            valor -= qtd * nota;
        }
    });
    document.getElementById("resultado").innerHTML = resultado;
}