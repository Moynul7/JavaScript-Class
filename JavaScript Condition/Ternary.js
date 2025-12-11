
// const age = 20;
// if (age >= 18) {
//     console.log("You are now voter"); 
// } else {
//     console.log("Tomar akhono voter hoyar boyos hoy nai"); 
// }


// Ternary JS structure(condition, ? and :)
// condition, ? do something when true, : do something when false
// ternary.js

const voterAge = 16;
voterAge >= 18 ? console.log("Vai Apni vote dite jan nai akhono") : console.log("apni to voteri hon nai akhon vote dite jaben kno");


//Simple ternary
let price = 500;
const isLeader = true;

// if (isLeader == true) {
//     price = 0;
// } else {
//     price = price + 100;
// }
// console.log(price);

price = isLeader == true ? 0 : price + 100;
console.log(price);

let letsGo = 10;
const noRain = true;
letsGo = noRain == true ? "10:00 PM" : letsGo + ':30 PM';
console.log(letsGo);

// semi-tarnary
let ticketPrice = 1020;
let isOlder = true;
// if (isOlder === true) {
//     if (ticketPrice > 1000) {
//         ticketPrice = ticketPrice / 2;
//     } else {
//         ticketPrice = 0;
//     }
    
// } else {
//     ticketPrice = ticketPrice;
// }

// console.log(ticketPrice);

// short
// ticketPrice > 1000 ? ticketPrice / 2 : 0
ticketPrice = isOlder === true ? ticketPrice > 1000 ? ticketPrice /2 : 0 : ticketPrice + 50;
console.log(ticketPrice);

//
let zooTicketPrice = 50;
let isChild = true;
const ageEntry = 10;
// if (isChild === true) {
//     if (ageEntry >=12) {
//         zooTicketPrice = zooTicketPrice / 2;
//     } else {
//         if (ageEntry >=10) {
//             // 60% Discount
//              zooTicketPrice = zooTicketPrice * 60 / 100;
//         }
//     }
// } else {
//     zooTicketPrice = zooTicketPrice;
// }

//************************************************** */


zooTicketPrice = isChild === true ? ageEntry >=12 ? zooTicketPrice / 2 : ageEntry >=10 ? zooTicketPrice / 5 : 0 : zooTicketPrice;
console.log(zooTicketPrice);