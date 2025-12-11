
// Sum Avarage

function calculateAvarage(numbers) {
    let sum = 0;
    // for (let i = 0; i < numbers.length; i++) {
    //     // sum = sum + numbers[i]; 
    //     sum += numbers[i];
    // }
    // return sum / numbers.length;

    for(const number of numbers){
        sum += number;
    }
    return sum / numbers.length;
}

const numbers = [10, 20, 30, 60];
const avarage = calculateAvarage(numbers);
console.log(avarage);
