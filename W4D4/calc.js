

const display = document.querySelector(".display");



let calculatorDisplay = '';


document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.dataset.value;
        console.log('Pressed:', value)

        if (value === "C") {
            calculatorDisplay = '';
        } else if (value === "=") {
            try {
                calculatorDisplay = eval(calculatorDisplay).toString();
            } catch {
                calculatorDisplay = "Error";
            }
        } else {
            calculatorDisplay += value;
        }

        display.textContent = calculatorDisplay;
    })
})




