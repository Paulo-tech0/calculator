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
  clear: function (){
    this.wholeFirstNumber = [];
    this.wholeSecondNumber = [];
    this.operands = [];
    this.firstNumber = null;
    this.secondNumber = null;
    this.operator = null;
    this.evaluation = null;
  },
};
const container = document.querySelector("#container");
const results = document.querySelector("#results");
const numbers = document.querySelector("#numbers");
const operators = document.querySelector("#operators");

container.addEventListener("click",event=>{
  let number_clicked = +event.target.textContent;
  if (event.target.parentNode.parentNode != container) return;
  else if (operations.evaluation!=null&&isNaN(number_clicked)&&event.target.textContent!="="&&event.target.textContent!="C"){
    operations.firstNumber = operations.evaluation;
    operations.evaluation = null;
    operations.secondNumber = null;
    operations.operator = event.target.textContent;
    operations.operands = null;
  }
  else if (operations.evaluation!=null&&typeof(number_clicked)==="number"&&!isNaN(number_clicked)){
    operations.clear();
    operations.wholeFirstNumber.push(number_clicked);
    return;
  }
  else if (event.target.textContent==="C"){
    operations.clear();
  }
  //get first number
  else if (operations.firstNumber===null&&typeof(number_clicked)==="number"&&!isNaN(number_clicked)){
    operations.wholeFirstNumber.push(number_clicked);
    results.textContent = `${operations.wholeFirstNumber.join("")}`;
  }
  //get operator
  else if (operations.operator===null&&event.target.textContent!="="&&event.target.textContent!="C"){
    operations.firstNumber = +operations.wholeFirstNumber.join("");
    operations.operands.push(operations.firstNumber);
    operations.operator = event.target.textContent;
    operations.operands.push(operations.operator);
    results.textContent = `${operations.wholeFirstNumber.join("")}${operations.operator}`;
  }
  //get second number
  else if (operations.secondNumber===null&&typeof(number_clicked)==="number"&&!isNaN(number_clicked)){
    operations.wholeSecondNumber.push(number_clicked);
    results.textContent = `${operations.wholeFirstNumber.join("")}${operations.operator}${operations.wholeSecondNumber.join("")}`;
  }
  //evaluate if "=" is pressed
  else if (event.target.textContent==="="){
    operations.secondNumber = +operations.wholeSecondNumber.join("");
    operations.operands.push(operations.operator);
    operations.evaluation = operations.operate(operations.firstNumber,operations.operator,operations.secondNumber);
    results.textContent = `${operations.evaluation}`;
    }
  console.log(`operations.firstNumber:${operations.firstNumber}\noperations.secondNumber:${operations.secondNumber}\noperations.operator:${operations.operator}\n${operations.evaluation}\noperations.wholeFirstNumber.join(""):${operations.wholeFirstNumber.join("")}\noperations.wholeSecondNumber.join(""):${operations.wholeSecondNumber.join("")}\noperations.operands.join(""):${operations.operands.join("")}\noperations.evaluation:${operations.evaluation}`)
  }
);
