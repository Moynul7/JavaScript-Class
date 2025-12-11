
const userName = 'John';
const name = "john";

// if (userName === name) {
//     console.log('You can Proced next one');
// } else {
//     console.log(`You can't Proced next one`);
// }

if (userName.toUpperCase === name.toUpperCase) {
    console.log('You can Proced next one');
} else {
    console.log(`You can't Proced next one`);
}


// tirm use, trim use kore string or number er space delete kora jay

const drink = 'water';
const liquid = ' water '; 

if (drink.trim() === liquid.trim()) {
    console.log('Pani er opor name life');
} else {
    console.log('Pani akhn kintu khaor upojogi na');
}