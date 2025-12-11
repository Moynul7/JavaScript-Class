// Comparison
// Less: <, Grater: >, Equal: ==, not Equal: !=, Grather or Equal: >=, and: &&, or: ||,

let weight = 55;

if (weight > 50) {
    console.log("Apnak weight Komate hobe");
    
} else{
    console.log("Apnak weight Komate hobe na");
}
/// Multiple condition

const salaryRange = 25000;
const BCS = true;
const height = 60;

if (salaryRange >= 20000 && height >55 && BCS == true) {
    console.log("Ei rokom Patro Amra khujtechi");
    
} else{
    console.log("Amader k aro Patro khujte hobe");
}


//complex Condition

let bananaPrice = 10;
let rutiPrice = 15;
let teaPrice = 5;

if (bananaPrice > 10 && rutiPrice == 15 && teaPrice > 10 ) {
    console.log('Ami Sobgulo ek sathe khte chai');
    
} else{
    console.log("Na bhai amar Banana and ruti hole cholbe");
};

// Multi condition

const shirtPrice = 3000;
if (shirtPrice >= 4000) {
    // 10% Discount
    const discountPrice = shirtPrice * 10 / 100;
    const payAmount = shirtPrice - discountPrice;
    console.log("Pay Amount:", payAmount); 
}
else if(shirtPrice > 2000){
    // 5% Discount
    const discountPrice = shirtPrice * 5 / 100;
    const payAmount = shirtPrice - discountPrice;
    console.log("Pay Amount:", payAmount); 
}
else{
    console.log("Vai Komano konovabe somvob na:", shirtPrice);
}


//

const rain = 30; // rain jodi 30% thake
const umbrella = true;
const time = 10;

if (rain <= 30 && umbrella == true && time == 10) {
    console.log("Amra mone hoy Jete Pari");
    
} else {
    console.log("Amra aro kisu somoy dekhte pari");
}
