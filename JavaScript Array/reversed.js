// Reversed
const numbers = [1, 2, 3, 4, 5];
numbers.reverse();
// console.log(numbers);

//

const reversedNumbers = [1, 2, 3, 4, 5];
const revNumbers = [];
for(const num of reversedNumbers){
    revNumbers.unshift(num);
}
// console.log(revNumbers);


// 
const newNumbers = [1, 2, 3, 4, 5];
const rev_Numbers = [];

for (let i = 0; i < newNumbers.length; i++) {
    const element = newNumbers[i];
    rev_Numbers.unshift(element);
}

console.log(rev_Numbers);

// reversed side
const newReversedNumbers = [];

for( i = newNumbers.length - 1; i >= 0; i--){
    const num = newNumbers[i];
    newReversedNumbers.push(num);
}

console.log(newReversedNumbers);


//

const userName = ['John', 'Karim'];
userName.reverse();
console.log(userName);


