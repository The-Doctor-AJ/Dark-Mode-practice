alert("Welcome!");

let darkMode = false;
const body = document.body;
const btn = document.getElementById("btn");

function toggleMode() {
  darkMode = !darkMode;
  if (!darkMode) {
    body.style.backgroundColor = "black";
    body.style.color = "white";
  } else {
    body.style.backgroundColor = "white";
    body.style.color = "black";
  }
}
toggleMode();

btn.addEventListener("click", toggleMode);
