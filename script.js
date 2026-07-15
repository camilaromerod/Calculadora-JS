function calcular(operacion) {
    // Capturamos los valores de las cajas de texto
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);
    let resultado = 0;

    // Evaluamos qué botón se presionó
    if (operacion === '+') {
        resultado = n1 + n2;
    } 
    else if (operacion === '-') {
        resultado = n1 - n2;
    } 
    else if (operacion === '*') {
        resultado = n1 * n2;
    } 
    else if (operacion === '/') {
        resultado = n1 / n2;
    } 
    else if (operacion === '^') {
       
        resultado = Math.pow(n1, n2);
    } 
    else if (operacion === 'sqrt') {

        resultado = Math.sqrt(n1);
    }


    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}