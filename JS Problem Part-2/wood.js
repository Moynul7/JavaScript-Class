// Wood Calculator

function woodCalculator(chairQuantity, tableQuantity, bedQuantity) {
    const perChairWood = 3; // cft
    const perTableWood = 10; // cft
    const perBedWood = 50; // cft

    const totalChair = perChairWood * chairQuantity;
    const totalTable = perTableWood * tableQuantity;
    const totalBed = perBedWood * bedQuantity;

    const totalWood = totalChair + totalTable + totalBed;
    
    return totalWood;
    
}

const wood = woodCalculator(1, 1, 2);
console.log('Wood Needed: ', wood);

// Price Calculate

function priceCalculator(shirtQuantity, pantQuantity, shoeQuantity) {
    const perShirtPrice = 300;
    const perPantPrice = 500;
    const perShoePrice = 700;

    const totalShirt = perShirtPrice * shirtQuantity;
    const totalPant = perPantPrice * pantQuantity;
    const totalShoe = perShoePrice * shoeQuantity;

    const totalPrice = totalShirt + totalPant + totalShoe;

    return totalPrice;
}

const price = priceCalculator(2, 2, 1);
console.log('Total Taka Needed: ', price);


