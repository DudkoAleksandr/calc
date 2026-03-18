let resultDisplay = document.querySelector(".display__result");
const btnNum = document.querySelectorAll(".btn__num");
const btnResult = document.querySelector(".btn__result");
const btnOperation = document.querySelectorAll(".btn__operation");
const btnAc = document.querySelector(".btn__ac");
const calcMain = document.querySelector(".calcucaltor__main");


btnAc.addEventListener("click", () => {
  resultDisplay.innerHTML = "";
  numOne = "";
});


btnResult.addEventListener("click", () => {
resultDisplay.innerHTML = eval(resultDisplay.innerHTML);
});

calcMain.addEventListener("click", (event) => {
  if (event.target.classList.contains("btn__num") === true) {
    resultDisplay.innerHTML += event.target.value;
  } else if (event.target.classList.contains("btn__operation") === true) {
    resultDisplay.innerHTML += event.target.value;
  }
});
