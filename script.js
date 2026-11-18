const operations = {
  wholeFirstNumber: [],
  wholeSecondNumber: [],
  operands: [],
  firstNumber: null,
  secondNumber: null,
  operator: null,
  evaluation: null,
  add: function (a,b){
    return a+b;
  },
  subtract: function (a,b){
    return a-b;
  },
  multiply: function (a,b){
    return a*b;
  },
  divide: function (a,b){
    return a/b;
  },
  operate: function (num1,operat,num2){
    if (operat === "+") return  this.add(num1,num2);
    else if (operat === "-") return this.subtract(num1,num2);
    else if (operat === "*") return this.multiply(num1,num2);
    else if (operat === "/") return this.divide(num1,num2);
  },
};
const container = document.querySelector("#container");
const results = document.querySelector("#results");
const numbers = document.querySelector("#numbers");
const operators = document.querySelector("#operators");

container.addEventListener("click",event=>{
  let number_clicked = +event.target.textContent;
  if (event.target.parentNode.parentNode != container) return;
  else if (operations.firstNumber===null&&typeof(number_clicked)==="number"&&!isNaN(number_clicked)){
    operations.wholeFirstNumber.push(number_clicked);
    /*else if (isNaN(number_clicked)){
      operations.firstNumber = operations.wholeFirstNumber.join("");
      operations.operands.push(operations.firstNumber);
      results.textContent=`${operations.operands.join("")}`;
    }*/
  }
  else if (operations.operator===null&&event.target.textContent!="="&&event.target.textContent!="C"){
    operations.firstNumber = +operations.wholeFirstNumber.join("");
    operations.operands.push(operations.firstNumber);
    operations.operator = event.target.textContent;
    operations.operands.push(operations.operator);
  }
  else if (operations.secondNumber===null&&typeof(number_clicked)==="number"&&!isNaN(number_clicked)){
    operations.wholeSecondNumber.push(number_clicked);
  }
  else if (event.target.textContent==="="){
    operations.secondNumber = +operations.wholeSecondNumber.join("");
    operations.operands.push(operations.operator);
    operations.evaluation = operations.operate(operations.firstNumber,operations.operator,operations.secondNumber);
    }
  console.log(`First:${operations.firstNumber}\nSecond:${operations.secondNumber}\nOperator:${operations.operator}\n${operations.evaluation}`)
  }
);
