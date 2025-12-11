//1st
let burgerPrice = 500;
if (burgerPrice > 500) {
    console.log(burgerPrice, "Free Coke for you");
} else {
    console.log(burgerPrice + 30);
}

//2nd BMi Formula
//  - Calculate BMI using the formula: BMI = weight (kg) / (height (m))^2
//     - BMI < 18.5, you are underweight.
//     - BMI >= 18.5 and BMI <=24.9, you are normal.
//     - BMI >=25 and BMI <= 29.9, you are overweight.
//     - Otherwise, you are obese.

const weight = 26.5;
const height = 30;

if (weight < 18.5 && height < 18.5) {
    console.log('you are underweight');
    
} else {
    if (weight >= 18.5 && height <= 24.9) {
        console.log('you are normal');
    } else {
        if (weight >=25 && height <= 29.9) {
            console.log('you are overweight');
        } else {
            console.log('you are obese');
        }
    }
}

// 3 Grade Calculator
/***
Grade Calculator
Create a simple JavaScript program that takes a student's score as input and returns their corresponding grade based on the following grading scale:

    A: 90-100
    B: 80-89
    C: 70-79
    D: 60-69
    F: 0-59

***/

const examResult = 95;

if (condition) {
    
} else {
    
}