// 12 inch 1 Feet

function inchToFeet(num) {
    const feet = num / 12;
    return feet;
}

const inch = 75;
const result = inchToFeet(inch);
console.log(result);


function inchToFeet2(inch) {
    const feetFraction = inch / 12;
    const feetNumber = parseInt(feetFraction);
    const inchRemaining = inch % 12; // vagsesh ber korar jnno
    const feetResult =  feetNumber + " Feet " + inchRemaining + " Inch";
    return feetResult;
}

const myResult = inchToFeet2(55);
console.log(myResult);

// Miles to Kilometer

function milesToKilometer(mile) {
    const Kilo = mile * 1.60934;
    return Kilo;
}

const kilometer = milesToKilometer(2);
console.log(kilometer);


// conver inch to Feet

function inchToFeet2(inch){
    const feetFraction = inch / 12;
    const feetNumber = parseInt(feetFraction);
    const inchRemaining = inch % 12;
    const result = feetNumber + " Feet " + inchRemaining + " inch";
    return result;
}

const feetResult = inchToFeet2(80);
console.log(feetResult);


