function findLargest(a, b, c) {

    let largest;

    if (a >= b && a >= c) {

        largest = a;

    } else if (b >= a && b >= c) {

        largest = b;

    } else {

        largest = c;
    }

    return largest;
}

let result = findLargest(45, 85, 60);

console.log("Largest Number : " + result);