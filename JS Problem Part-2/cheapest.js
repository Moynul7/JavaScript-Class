
// Find Cheapest phone in array

function getCheapestPhone(phones) {
    let cheapest = phones[0];
    for(const phone of phones){
        if (phone.Price < cheapest.Price) {
            cheapest = phone;
        }
    }
    return cheapest;
}


const phones = [
    {Name: 'Samsung', Price: 20000, camera:'12mp', color: 'Black'},
    {Name: 'HTC', Price: 25000, camera:'12mp', color: 'Black'},
    {Name: 'Vivo', Price: 30000, camera:'12mp', color: 'Black'},
    {Name: 'Walton', Price: 18000, camera:'12mp', color: 'Black'},
    {Name: 'xiomi', Price: 40000, camera:'12mp', color: 'Black'}
]

const mobile = getCheapestPhone(phones);
console.log(mobile);