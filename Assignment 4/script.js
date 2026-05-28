function calculate(op) {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let result;

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("result").innerText = "Result: Please enter valid numbers";
        return;
    }

    switch (op) {
        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":
            if (num2 === 0) {
                result = "Cannot divide by 0";
            } else {
                result = num1 / num2;
            }
            break;

        case "%":
            result = num1 % num2;
            break;

        default:
            result = "Invalid operation";
    }

    document.getElementById("result").innerText = "Result: " + result;
}