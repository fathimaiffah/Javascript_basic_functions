function calculateTotal(price1, price2, price3, price4, price5) {

    let total = price1 + price2 + price3 + price4 + price5;

    return total;
}

function calculateFinalAmount(total) {

    let discount = 0;

    if (total > 10000) {

        discount = total * 10 / 100;

    } else {

        discount = 0;
    }

    let finalAmount = total - discount;

    return finalAmount;
}

let totalPrice = calculateTotal(2500, 3500, 1500, 4000, 500);

let finalPrice = calculateFinalAmount(totalPrice);

console.log("Total Price : Rs. " + totalPrice);

console.log("Discount : Rs. " + (totalPrice - finalPrice));

console.log("Final Amount : Rs. " + finalPrice);