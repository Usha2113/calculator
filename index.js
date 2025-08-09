let displayValue = "";

function updateDisplay(value) {
  document.getElementById("display").textContent = value || "0";
}

function clearDisplay() {
  displayValue = "";
  updateDisplay(displayValue);
}

function appendNumber(number) {
  displayValue += number;
  updateDisplay(displayValue);
}

function appendOperator(operator) {
  if (["+", "-", "*", "/"].includes(displayValue.slice(-1))) return; // Prevent consecutive operators
  displayValue += operator;
  updateDisplay(displayValue);
}

function calculate() {
  try {
    const result = eval(displayValue.replace(/×/g, "*").replace(/÷/g, "/"));
    displayValue = result.toString();
    updateDisplay(displayValue);
  } catch (error) {
    displayValue = "";
    updateDisplay("Error");
  }
}
