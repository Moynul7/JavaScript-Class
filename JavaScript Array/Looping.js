
const friends = ['Rakib', 'shakib', 'Riyad','Rakib', 'shakib', 'Riyad'];

for(const friend of friends){
    console.log(friend);
    
}

for (let i = 1; i < friends.length; i++) {
    const element = friends[i];
    console.log(i + "." + element);
    
}

let number = [40, 60, 50];
let sum = 0;
for (let i = 0; i < number.length; i++) {
    const element = number[i];
    sum += element;
    
}
console.log(sum);
