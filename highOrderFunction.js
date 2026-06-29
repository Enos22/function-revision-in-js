const add = (a, b) => a + b;
const multiplication = (a, b) => a * b;
const division = (a, b) => a / b;
const modulo = (a, b) => a % b;

function calculator(num1, num2, addition, multiply, divide, remainder){
    console.log(addition(num1, num2));
    console.log(multiply(num1, num2));
    console.log(remainder(num1, num2));
    console.log(divide(num2, num1));
};
calculator(8,7, add, multiplication, division,modulo);