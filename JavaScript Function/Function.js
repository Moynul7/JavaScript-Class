//Fucntion Declaration

function brushTeeth() {
    console.log('2 min goso and goso fena felo');
}

//Function call
brushTeeth();

function sum(x, y){
    const result = x + y;
    // console.log(result);
    return result;
}

const total = sum(10, 15);
console.log(total);

const sumTotal = sum(10, 55);
console.log(sumTotal);

//

function square(num){
    const result = num * num;
    return result;
}

const Square = square(5);
console.log(Square);

//

function ageCalculator (num1, num2){
    const difference = num1 - num2;
    console.log(num1, num2, 'difference is', difference);
}

const fatherAge = 50;
const sonAge = 30;

ageCalculator(fatherAge, sonAge);