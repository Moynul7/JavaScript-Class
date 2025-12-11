
function variusPara(str){
    const size = str.length; // Stirng koto gulo word ace ber hobe
    if(size % 2 === 0){
        console.log('Even Size');
    }
    else{
        console.log('Odd Size');
    }
    
}
variusPara("I am Working");

function doubleOrTriple(num, DoDouble){
    if(DoDouble === true){
        const result = num * 2;
        return result;
    }
    else{
        const result = num * 3;
        return result;
    }
}
const myResult = doubleOrTriple(10, false);
console.log(myResult);

// sum ber kora

function sumOfNumber(numbers){
    let sum = 0;
    for (const number of numbers) {
        sum = sum + number;
    }
     return sum;
}

const sumNumber = [12, 13, 15];
const result = sumOfNumber(sumNumber);
console.log(result);


// even number

function evenNumbersOnly(numbers){
    let  even = [];
    for(const number of numbers){
        if(number % 2 === 0){
            even.push(number)
        }
    }
    return even;
}
 const numbs = [10, 13, 20, 26, 35];
 const evenResult = evenNumbersOnly(numbs);
 console.log(evenResult);
 

