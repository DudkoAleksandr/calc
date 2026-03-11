let resultDisplay = document.querySelector(".display__result");
const btnOne = document.querySelector(".btn__one");
const btnTwo = document.querySelector(".btn__two");
const btnThree = document.querySelector(".btn__three");
const btnFour = document.querySelector(".btn__four");
const btnFive = document.querySelector(".btn__five");
const btnSix = document.querySelector(".btn__six");
const btnSeven = document.querySelector(".btn__seven");
const btnEight = document.querySelector(".btn__eight");
const btnNine = document.querySelector(".btn__nine");
const btnZero = document.querySelector(".btn__zero");
const btnPlus = document.querySelector(".btn__plus");
const btnMinus = document.querySelector(".btn__minus");
const btnMultiply = document.querySelector(".btn__multiply");
const btnResult = document.querySelector(".btn__result");
const btnDivide = document.querySelector(".btn__divide");

let numOne = []
console.log(numOne);

btnOne.addEventListener("click", () => {
  numOne.push(1)
  resultDisplay.innerHTML = numOne
});

btnTwo.addEventListener("click", () => {
  numOne = numOne + "2";
  resultDisplay.innerHTML = numOne;
});


btnPlus.addEventListener('click', () => {
  let sum = resultDisplay + resultDisplay;
console.log(sum)
})