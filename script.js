const operations = {
  wholeFirstNumber: [],
  wholeSecondNumber: [],
  operands: [],
  firstNumber: null,
  secondNumber: null,
  operator: null,
  evaluation: null,
  add: function (){
    return this.firstNumber+this.secondNumber;
  },
  subtract: function (){
    return this.firstNumber-this.secondNumber;;
  },
  multiply: function (){
    return this.firstNumber*this.secondNumber;;
  },
  divide: function (){
    return this.firstNumber/this.secondNumber;;
  },
  operate: function (){
    if (this.operator === "+") return  this.add();
    else if (this.operator === "-") return this.subtract();
    else if (this.operator === "*") return this.multiply();
    else if (this.operator === "/") return this.divide();
  },
};
const container = document.querySelector("#container");
const results = document.querySelector("#results");
const numbers = document.querySelector("#numbers");
const operators = document.querySelector("#operators");

container.addEventListener("click",event=>{
  let number_clicked = +event.target.textContent;
  if (event.target.parentNode.parentNode != container) return;
  else if (!operations.firstNumber){
    if (!isNaN(number_clicked)&&typeof(number_clicked)==="number"){
      operations.wholeFirstNumber.push(number_clicked);
    }
    else if (isNaN(number_clicked)){
      operations.firstNumber = operations.wholeFirstNumber.join("");
      operations.operands.push(operations.firstNumber);
    }
  }
  else if (!operations.operator&&isNaN(number_clicked)&&event.target.textContent!="="&&event.target.textContent!="C"){
    operations.operator = event.target.textContent;
    operations.operands.push(operations.operator);
  }
  else if (!operations.secondNumber){
    if (!isNaN(number_clicked)&&typeof(number_clicked)==="number"){
      operations.wholeSecondNumber.push(number_clicked);
    }
    else if (event.target.textContent==="="){
      operations.secondNumber = operations.wholeSecondNumber.join("");
    }
  }
  results.textContent=`${operations.operands.join("")}`
});
