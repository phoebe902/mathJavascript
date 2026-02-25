function solve(){
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let op = document.getElementById("operator").value;

    let answer;

    if(op === "add") answer = num1 + num2;
    if(op === "subtract") answer = num1 - num2;
    if(op === "multiply") answer = num1 * num2;
    if(op === "divide") answer = num1 / num2;

    document.getElementById("result").innerHTML = "Result: " + answer;
}