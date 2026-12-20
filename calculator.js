
const display = document.getElementById("display");
const previousDisplay = document.getElementById("previousDisplay");

function appendValue(value) {
    if (display.value === "Error") {
        display.value = "";
    }

    display.value += value;
}

function clearDisplay() {
    display.value = "";
    previousDisplay.textContent = "";
}

function deleteLast() {
    if (display.value === "Error") {
        clearDisplay();
        return;
    }

    display.value = display.value.slice(0, -1);
}

function calculate() {
    const expression = display.value.trim();

    if (expression === "") {
        return;
    }

    try {
        // Only allow calculator characters
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        // Evaluate the permitted mathematical expression
        const result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        previousDisplay.textContent = expression + " =";
        display.value = String(Number(result.toPrecision(12)));

    } catch (error) {
        display.value = "Error";
        previousDisplay.textContent = "Invalid calculation";

        setTimeout(function () {
            if (display.value === "Error") {
                clearDisplay();
            }
        }, 1200);
    }
}

// Keyboard support
document.addEventListener("keydown", function (event) {
    const key = event.key;

    if (/^[0-9+\-*/%.()]$/.test(key)) {
        appendValue(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteLast();
    } else if (key === "Escape") {
        clearDisplay();
    }
});

// Automatic footer year
document.getElementById("year").textContent =
    new Date().getFullYear();
