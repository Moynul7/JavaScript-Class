
function add(num1, num2){
    return num1 + num2;
}

function subtarct(num1, num2){
    return num1 - num2;
}

function multiply(num1, num2){
    return num1 * num2;
}

function divided(num1, num2){
    return num1 / num2;
}

function calculator(a, b, operation) {
    if (operation === 'add') {
        const result = add(a, b);
        return result;
    }
    else if (operation === 'subtract') {
        const result = subtarct(a, b);
        return result;
    }
    else if (operation === 'multiply') {
        const result = multiply(a, b);
        return result;
    }
    else if (operation === 'divied') {
        const result = divided(a, b);
        return result;
    }
}

const result = calculator(5, 8, 'divied');
console.log(result);

