
//

function getPrice(products){
    let sum = 0;
    for(const product of products){
        sum += product.Price;
    }
    return sum;
}

function cartTotal(products) {
    let total = 0;
    for(const product of products){
        const thisProductCost = product.Price * product.Quantity;
        total += thisProductCost;
    }
    return total;
}

const products = [
    {Name: 'Shirt', Price: 300, Quantity: 2},
    {Name: 'Pant', Price: 500, Quantity: 2},
    {Name: 'Shoe', Price: 700, Quantity: 2}
];

const price = getPrice(products);
const totalPrice = cartTotal(products);
console.log(price, totalPrice);
