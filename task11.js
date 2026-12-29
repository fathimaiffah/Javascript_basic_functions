function calculateBill(units) {

    let bill = 0;

    if (units <= 60) {

        bill = units * 10;

    } else if (units <= 120) {

        bill = units * 15;

    } else {

        bill = units * 20;
    }

    return bill;
}

let customer1 = calculateBill(50);

let customer2 = calculateBill(100);

let customer3 = calculateBill(150);

console.log("Customer 1 Bill : Rs. " + customer1);
console.log("Customer 2 Bill : Rs. " + customer2);
console.log("Customer 3 Bill : Rs. " + customer3);