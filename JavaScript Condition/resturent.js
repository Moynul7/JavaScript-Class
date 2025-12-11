const age = 52;
const price = 500;

if(age <= 12){
    console.log("Kono Fee Lagbe na");
}
else if(age >=60){
    //50% Discount
    const discount = price * 50 / 100;
    const payAmount = price - discount;
    console.log(payAmount);
}
else if(age >= 50){
    //20% Discount
    const discount = price * 20 / 100;
    const payAmount = price - discount;
    console.log(payAmount);
}
else{
    console.log(price );
}