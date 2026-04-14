let input = document.querySelector("input");

function addValue(value) {
  input.value += value;
}

function clearVal() {
  input.value = "";
}

function deletecharacter() {
  input.value = input.value.slice(0, -1);
}

function evaluateval() {
  try {
    input.value = eval(input.value);
  } catch {
    input.value = "Error";
  }
}
