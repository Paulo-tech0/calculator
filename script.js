const operations = {
  firstNumber: 0,
  secondNumber: 0,
  operator: "+",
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
