

// Validation js


//number
function multiply(num1, num2){
    if( typeof num1 !== 'number' || typeof num2 !== 'number'){
        return 'Please provide a number';
    }
    else{
        const result = num1 * num2;
        return result;
    }
}

const result = multiply( 5, 'seven');
console.log(result);

//string

function fullName(firstname, Lastname) {
    if( typeof firstname !== 'string'){
        return 'Frist name should be provide string';
    }

    else if(typeof Lastname !== 'string') {
        return 'Second name should be provide string';
    }
    else{
        const fullName = firstname + ' ' + Lastname;
        return fullName;
    }
}

const userName = fullName('Rakib', 'Hasan');
console.log(userName);


//object

function getPrice(product) {
    if (typeof product !== 'object') {
        return 'Please provide a object';
    }
    else{
        const price = product.Price;
        return price;
    }
}

// const price = getPrice({Name: "Alu", Price: 35});
const price = getPrice(5);
console.log(price);


//Array

function getSecond(numbers) {
    if (Array.isArray(numbers) === false) {
        return 'Please provide a array';
    }
    else{
        const second = numbers[1];
        return second;
    }
}

// const second = getSecond([10, 15, 20]);
const second = getSecond(10);
console.log(second);


