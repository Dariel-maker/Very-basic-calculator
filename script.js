const display = document.getElementById("display");

let currentNumber = "0";
let previousNumber = null;
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
    display.textContent = currentNumber
}

document.querySelectorAll(".number").forEach(button => {
    button.addEventListener("click", () => {

const number = button.dataset.number;

        if (currentNumber === "0" || shouldResetDisplay) {
            currentNumber = number;
            shouldResetDisplay = false;
        } else {
            currentNumber += number;
        }

        updateDisplay();
    });
});

document.querySelectorAll("[data-operator]").forEach(button => {
    button.addEventListener("click", () => {

        previousNumber = Number(currentNumber);
        operator = button.dataset.operator;

        shouldResetDisplay = true;
    });
});


document.querySelectorAll("[data-action]").forEach(button => {
    button.addEventListener("click", () => {

        const action = button.dataset.action;

        if (action === "decimal") {

            if (!currentNumber.includes(".")) {
                currentNumber += ".";
            }

        } else if (action === "clear") {

            currentNumber = "0";
            previousNumber = null;
            operator = null;

        } else if (action === "sqrt") {

            currentNumber = String(Math.sqrt(Number(currentNumber)));

        } else if (action === "equals") {

            const secondNumber = Number(currentNumber);
            let result;

            if (operator === "+") {
                result = previousNumber + secondNumber;

            } else if (operator === "-") {
                result = previousNumber - secondNumber;

            } else if (operator === "*") {
                result = previousNumber * secondNumber;

            } else if (operator === "/") {
                result = previousNumber / secondNumber;

            } else if (operator === "**") {
                result = previousNumber ** secondNumber;
            }

            if (result !== undefined) {
                currentNumber = String(result);
            }

            previousNumber = null;
            operator = null;
            shouldResetDisplay = true;
        }

        updateDisplay();
    });
});
