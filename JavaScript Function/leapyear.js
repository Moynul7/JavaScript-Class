
// LeapYear divisible by 4

function isLeapYear(year){
    if ( year % 4 === 0) {
        return true;
    }
    return false;
}

const year = isLeapYear(2025);
console.log(year);


function isLeapYear2(year){
    if(year % 100 !== 0 && year % 4 === 0){
        return true;
    }
    if(year % 100 === 0 && year % 400 === 0){
        return true;
    }
    return false;
}

const isLeap = isLeapYear2(2028);
console.log(isLeap);
