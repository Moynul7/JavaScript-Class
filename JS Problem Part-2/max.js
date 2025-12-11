
const Rakib = 30;
const Shakib = 40;

if(Rakib > Shakib){
    console.log('Rakib Will Get Starwberry');
} else{
    console.log('Shakib Will Get Starwberry');
}

// inside function

function getMax(num1, num2){
    if(num1 > num2){
        return num1;
    }
    else{
        return num2;
    }
}

const number = getMax(30, 40);
const result = number;
console.log(result);

//a, b, c whic a big number

const a = 20;
const b = 60;
const c = 40;

if(a > b && a > c){
    console.log('A is Big Number:', a);
}
else if ( b > a && b> c) {
    console.log('B is Big Number:', b);
} else {
    console.log('C is Big Number:', c);
}

// find array avarage number

function sumAvarage(numbers) {
    let sum = 0;
    for(const number of numbers){
        sum += number;
    }
    const count = numbers.length;
    const result = sum / count;
    return result;
}
const numbers = [30, 20, 10];
const avarage = sumAvarage(numbers);
console.log(avarage);

// find min number

function findMinNumber(numbers) {
    let min = numbers[0];
    for(const num of numbers){
        if (num < min) {
            min = num;
        }
    }
    console.log(min);
}
const numbers2 = [30, 60, 70, 90, 5];
findMinNumber(numbers2);
