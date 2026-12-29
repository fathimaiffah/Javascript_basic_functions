function calculateAverage(tamil, english, maths) {

    let total = tamil + english + maths;

    let average = total / 3;

    return average;
}

let result = calculateAverage(75, 85, 95);

console.log("Average Marks : " + result);