// Odd avarage number

function oddAvarage(numbers) {
    let odd = [];
    for(const number of numbers){
        // odd number condition
        if(number % 2 === 1){
            odd.push(number);
        }
    }
    let sum = 0;
    for(const number of odd){
        sum += number;
    }
    const count = odd.length;
    const avg = sum / count;
    return avg;
}

const numbers = [15, 20, 25, 30, 35, 40, 203];
const avg = oddAvarage(numbers);
console.log(avg);