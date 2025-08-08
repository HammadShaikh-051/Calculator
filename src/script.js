const display = document.querySelector("input")
const buttons = document.querySelectorAll("button");
const scientificKeys = document.getElementById("scientificKeys");
const toggleMode = document.getElementById("toggleMode");

let currentInput = "";

toggleMode.addEventListener("click", ()=>{
    scientificKeys.classList.toggle("hidden");
});

function updateDisplay(value) {
    display.value = value;
}

buttons.forEach(button => {
    if(button.id !== "toggleMode"){
        button.addEventListener("click", () => {
            handleInput(button.textContent);
        });
    }
});

function handleInput(value) {
    if (value === "AC") {
        currentInput = "";
        updateDisplay("");
    } else if (value === "DEL") {
        currentInput = currentInput.slice(0, -1);
        updateDisplay(currentInput);
    } else if(value === "^"){
        currentInput += "**";
        updateDisplay(currentInput);
    } else if(value === "√"){
        currentInput = Math.sqrt(currentInput);
        updateDisplay(currentInput);
    } else if (value === "=") {
        try {
            currentInput = eval(currentInput).toString();
            updateDisplay(currentInput);
        } catch (error) {
            updateDisplay("Error");
            currentInput = "";
        }
    } else {
        currentInput += value;
        updateDisplay(currentInput);
    }
}

document.addEventListener("keydown", (e)=> {
    if(
        (e.key >= "0" && e.key <="9") ||
        (e.key === ".") ||
        (e.key === "+") || (e.key === "-") || 
        (e.key === "/") || (e.key === "*") || (e.key === "%") ||
        (e.key === "=") || (e.key === "(") || (e.key === ")") ||
        (e.key === "^") 
    ) {
        e.preventDefault();
        handleInput(e.key);
    } else if(e.key === "Backspace"){
        handleInput("DEL");
    } else if(e.key.toLowerCase() === "c"){
        handleInput("AC");
    } else if(e.key === "Enter"){
        handleInput("=");
    }
});