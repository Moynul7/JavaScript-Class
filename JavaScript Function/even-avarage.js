
// 1st loop chalano
// looper maddhome even number check kore vitotre probesh kora
// even number gulo k ekta array moddhe dukhano
//

// Even avarage calculate Function

function evenAvarage(numbers) {
    let even = [];
    for(const number of numbers){
        if(number % 2 === 0){
            even.push(number)
        }
    }

    let sum = 0;
    for(const number of even){
        sum += number; // sum = sum + number;
    }
    const count = even.length; // Find Text Lenght, Output 3
    const avarage = sum / count;
    return avarage;
    
}

const numbers = [5, 10, 15, 20, 25, 30, 90];
const avg = evenAvarage(numbers);
console.log(avg);