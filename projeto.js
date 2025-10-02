document.getElementById('saida').innerHTML = `
multiplicação de numeros
<input type = "number" id = "numero1"> X
<input type = "number" id = "numero2"> = <span id= "res"></span>
<button onclick="mult()"> Multiplicar</button>

`
function mult(){
    let num1 = parseint(document.getElementByid("numero1").value);
    let num2 = parseint(document.getElementByid("numero2").value);
    let resp = num1 * num2
    document.getElementByid("res").innnerHTML = resp
}