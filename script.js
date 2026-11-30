const operations = {
  wholeFirstNumber: [],
  wholeSecondNumber: [],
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
    //if (b===0) return `OOPS`;
    return +Number.parseFloat(a/b).toFixed(5);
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
    this.firstNumber = null;
    this.secondNumber = null;
    this.operator = null;
    this.evaluation = null;
  },
};
const body = document.querySelector("body");
const container = document.querySelector("#container");
const results = document.querySelector("#results");

container.addEventListener("click",event=>{
  let number_clicked = +event.target.textContent;
  if (event.target.parentNode.parentNode != container) return;
  //
  else if (operations.firstNumber===null&&operations.secondNumber===null&&operations.operator===null&&isNaN(number_clicked)&&operations.wholeFirstNumber.length===0&&operations.wholeSecondNumber.length===0){
    return;
  }
  //uses previous evaluation as the first number of the new expression, if an operator is pressed immediately after one evaluation
  else if (operations.evaluation!=null&&isNaN(number_clicked)&&event.target.textContent!="="&&event.target.textContent!="C"){
    operations.firstNumber = +operations.evaluation;
    operations.evaluation = null;
    operations.secondNumber = null;
    operations.wholeFirstNumber = [];
    operations.wholeSecondNumber = [];
    operations.operator = event.target.textContent;
    results.textContent = `${operations.firstNumber}${operations.operator}`;
  }
  //resets the calculations if one number is pressed immediately after one evaluation
  else if (operations.evaluation!=null&&typeof(number_clicked)==="number"&&!isNaN(number_clicked)){
    operations.clear();
    operations.wholeFirstNumber.push(number_clicked);
    results.textContent = `${operations.wholeFirstNumber.join("")}`;
  }
  //resets the calculations and the results display if "C" is pressed
  else if (event.target.textContent==="C"){
    operations.clear();
    results.textContent = ``;
  }
  //get first number
  else if (operations.firstNumber===null&&typeof(number_clicked)==="number"&&!isNaN(number_clicked)){
    if (operations.wholeFirstNumber[0]===0){
      return;
    }
    operations.wholeFirstNumber.push(number_clicked);
    results.textContent = `${operations.wholeFirstNumber.join("")}`;
  }
  //get operator
  else if (operations.operator===null&&event.target.textContent!="="&&event.target.textContent!="C"){
    operations.firstNumber = +operations.wholeFirstNumber.join("");
    operations.operator = event.target.textContent;
    results.textContent = `${operations.firstNumber}${operations.operator}`;
  }
  //if another operator is pressed immediately after one operator is already pressed, it is replaced
  else if (operations.firstNumber!=null&&operations.operator!=null&&operations.secondNumber===null&&operations.wholeSecondNumber.length===0&&isNaN(number_clicked)&&event.target.textContent!="="&&event.target.textContent!="C"){
    operations.operator = event.target.textContent;
    results.textContent = `${operations.firstNumber}${operations.operator}`;
  }
  //get second number
  else if (operations.secondNumber===null&&typeof(number_clicked)==="number"&&!isNaN(number_clicked)){
    if (operations.wholeSecondNumber[0]===0){
      return;
    }
    operations.wholeSecondNumber.push(number_clicked);
    results.textContent = `${operations.firstNumber}${operations.operator}${operations.wholeSecondNumber.join("")}`;
  }
  //evaluate if "=" is pressed
  else if (event.target.textContent==="="&&operations.firstNumber!=null&&operations.wholeSecondNumber.length>0){
    operations.secondNumber = +operations.wholeSecondNumber.join("");
    operations.evaluation = operations.operate(operations.firstNumber,operations.operator,operations.secondNumber);
    if (operations.evaluation === Infinity||operations.evaluation===-Infinity||isNaN(operations.evaluation)) {
      results.textContent = `Invalid operation`;
      operations.clear();
      return;
    }
    results.textContent = `${operations.evaluation}`;
    }
  //evaluate the expression if first number, operator and second number is given, and another operator is pressed
  else if (operations.firstNumber!=null&&typeof(number_clicked)==="number"&&isNaN(number_clicked)&&operations.wholeSecondNumber.length>0&&operations.secondNumber===null) {
    operations.secondNumber = +operations.wholeSecondNumber.join("");
    operations.evaluation = operations.operate(operations.firstNumber,operations.operator,operations.secondNumber);
    if (operations.evaluation === Infinity||operations.evaluation===-Infinity||isNaN(operations.evaluation)) {
      results.textContent = `Invalid operation`;
      operations.clear();
      return;}
    operations.operator = event.target.textContent;
    results.textContent = `${operations.evaluation}${operations.operator}`;
    operations.firstNumber = operations.evaluation;
    operations.wholeFirstNumber = [];
    operations.wholeSecondNumber = [];
    operations.secondNumber = null;
    operations.evaluation = null;
  }
}
);

body.addEventListener("keydown",event=>{
  let key_pressed = event.key;
  let number_clicked = +key_pressed;
  let acceptable = [0,1,2,3,4,5,6,7,8,9,"+","-","*","/","Enter","c","Delete","="];
  if (!acceptable.includes(+key_pressed)&&!isNaN(number_clicked)) return;
  else if (!acceptable.includes(key_pressed)&&typeof(number_clicked)==="number"&&isNaN(number_clicked)){
    return;
  }
  //
  else if (operations.firstNumber===null&&operations.secondNumber===null&&operations.operator===null&&isNaN(number_clicked)&&operations.wholeFirstNumber.length===0&&operations.wholeSecondNumber.length===0){
    return;
  }
  //uses previous evaluation as the first number of the new expression, if an operator is pressed immediately after one evaluation
  else if (operations.evaluation!=null&&isNaN(number_clicked)&&key_pressed!="Enter"&&key_pressed!="="&&key_pressed!="c"&&key_pressed!="Delete"){
    operations.firstNumber = +operations.evaluation;
    operations.evaluation = null;
    operations.secondNumber = null;
    operations.wholeFirstNumber = [];
    operations.wholeSecondNumber = [];
    operations.operator = key_pressed;
    results.textContent = `${operations.firstNumber}${operations.operator}`;
  }
  //resets the calculations if one number is pressed immediately after one evaluation
  else if (operations.evaluation!=null&&typeof(number_clicked)==="number"&&!isNaN(number_clicked)){
    operations.clear();
    operations.wholeFirstNumber.push(number_clicked);
    results.textContent = `${operations.wholeFirstNumber.join("")}`;
  }
  //resets the calculations and the results display if "c" is pressed
  else if (key_pressed==="c"||key_pressed==="Delete"){
    operations.clear();
    results.textContent = ``;
  }
  //get first number
  else if (operations.firstNumber===null&&typeof(number_clicked)==="number"&&!isNaN(number_clicked)){
    if (operations.wholeFirstNumber[0]===0){
      return;
    }
    operations.wholeFirstNumber.push(number_clicked);
    results.textContent = `${operations.wholeFirstNumber.join("")}`;
  }
  //get operator
  else if (operations.operator===null&&key_pressed!="="&&key_pressed!="c"&&key_pressed!="Enter"&&key_pressed!="Delete"){
    operations.firstNumber = +operations.wholeFirstNumber.join("");
    operations.operator = key_pressed;
    results.textContent = `${operations.firstNumber}${operations.operator}`;
  }
  //if another operator is pressed immediately after one operator is already pressed, it is replaced
  else if (operations.firstNumber!=null&&operations.operator!=null&&operations.secondNumber===null&&operations.wholeSecondNumber.length===0&&isNaN(number_clicked)&&key_pressed!="Enter"&&key_pressed!="="&&key_pressed!="c"&&key_pressed!="Delete"){
    operations.operator = key_pressed;
    results.textContent = `${operations.firstNumber}${operations.operator}`;
  }
  //get second number
  else if (operations.secondNumber===null&&typeof(number_clicked)==="number"&&!isNaN(number_clicked)){
    if (operations.wholeSecondNumber[0]===0){
      return;
    }
    operations.wholeSecondNumber.push(number_clicked);
    results.textContent = `${operations.firstNumber}${operations.operator}${operations.wholeSecondNumber.join("")}`;
  }
  //evaluate if "=" or Enter is pressed
  else if ((key_pressed==="="||key_pressed==="Enter")&&operations.firstNumber!=null&&operations.wholeSecondNumber.length>0){
    operations.secondNumber = +operations.wholeSecondNumber.join("");
    operations.evaluation = operations.operate(operations.firstNumber,operations.operator,operations.secondNumber);
    if (operations.evaluation === Infinity||operations.evaluation===-Infinity||isNaN(operations.evaluation)) {
      results.textContent = `Invalid operation`;
      operations.clear();
      return;
    }
    results.textContent = `${operations.evaluation}`;
    }
  //evaluate the expression if first number, operator and second number is given, and another operator is pressed
  else if (operations.firstNumber!=null&&typeof(number_clicked)==="number"&&isNaN(number_clicked)&&operations.wholeSecondNumber.length>0&&operations.secondNumber===null) {
    operations.secondNumber = +operations.wholeSecondNumber.join("");
    operations.evaluation = operations.operate(operations.firstNumber,operations.operator,operations.secondNumber);
    if (operations.evaluation === Infinity||operations.evaluation===-Infinity||isNaN(operations.evaluation)) {
      results.textContent = `Invalid operation`;
      operations.clear();
      return;}
    operations.operator = key_pressed;
    results.textContent = `${operations.evaluation}${operations.operator}`;
    operations.firstNumber = operations.evaluation;
    operations.wholeFirstNumber = [];
    operations.wholeSecondNumber = [];
    operations.secondNumber = null;
    operations.evaluation = null;
  }
  else {
    return;
  }
}
);
