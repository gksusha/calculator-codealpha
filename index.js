const display = document.getElementById("display");

function append(value) {
  if (display.innerText === "0") {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
}

function appendOperator(operator) {
  const lastChar = display.innerText.slice(-1);
  if ("+-*/%".includes(lastChar)) {
    display.innerText = display.innerText.slice(0, -1) + operator;
  } else {
    display.innerText += operator;
  }
} 

function clearDisplay() {
  display.innerText = "0";
}

function backspace() {
  if (display.innerText.length === 1 || display.innerText === "Error") {
    display.innerText = "0";
  } else {
    display.innerText = display.innerText.slice(0, -1);
  }    
}

function calculate() {
  try {
    display.innerText = eval(display.innerText.replace("÷", "/").replace("×", "*"));
  } catch (error) {
    display.innerText = "Error";
  }
}

// Handle keyboard input once
document.addEventListener('keydown', (e) => {
  const key = e.key;
  if (!isNaN(key)) {
    append(key);
  } else if (["+", "-", "*", "/", "%"].includes(key)) {
    appendOperator(key);
  } else if (key === "Enter") {
    e.preventDefault();
    calculate();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === ".") {
    append(".");
  } else if (key.toLowerCase() === "c") {
    clearDisplay();
  }
});
