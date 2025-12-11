//**
//Frist100 ------> 100
//101To200 ------> 90
//above 200 ------> 70
 /** */

 function layeredDiscountPrice(quantity){
    const first100Price = 100;
    const second100Price = 90;
    const above200Price = 70;

    if(quantity <= 100){
        const total = quantity *first100Price;
        return total;
    }
    else if(quantity <= 200){
        const Frist100Total = first100Price * 100;
        const remainingQuantity = quantity - 100;
        const remainingTotal = remainingQuantity * second100Price;
        const total = Frist100Total + remainingTotal;
        return total;
    }
    else{
        const Frist100Total = first100Price * 100;
        const second100Total = second100Price * 90;
        const remainingQuantity = quantity - 200;
        const remainingTotal = remainingQuantity * above200Price;
        const total = Frist100Total + second100Total + remainingTotal;
        return total;
    }
 }

 const result2 = layeredDiscountPrice(201);
 console.log(result2);

 ///

 function layeredDiscountPrice2(quantity) {
    const first100Price = 100;
    const second100Price = 90;
    const above200Price = 70;
    if (quantity <=100) {
        const total = quantity * first100Price;
        return total;
    }
    else if (quantity <=200) {
        const Frist100Total = first100Price * 100;
        const remainingQuantity = quantity - 100;
        const remainingTotal = remainingQuantity * second100Price;
        const total = Frist100Total + remainingTotal;
        return total;
        
    }
    else{
        const Frist100Total = first100Price * 100;
        const second100Total = second100Price * 90;
        const remainingQuantity = quantity - 200;
        const remainingTotal = remainingQuantity * above200Price;
        const total = Frist100Total + second100Total + remainingTotal;
        return total;
    }
 }
 
 const result = layeredDiscountPrice2(201);
 console.log(result);
 