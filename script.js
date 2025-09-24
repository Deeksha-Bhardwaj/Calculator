let calculation = localStorage.getItem("calculation") || "";
displayresult(calculation);

function updatecalculation(num) {
  calculation = calculation + num;
  localStorage.setItem("calculation", calculation);
   displayresult(calculation);
}

function displayresult(value){
  let string = document.querySelector(`.js-result`)
  string.innerHTML = value;
}
