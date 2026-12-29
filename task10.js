function checkEligibility(age) {

    if (age >= 18) {

        return "Eligible to Vote";

    } else {

        return "Not Eligible";
    }
}

let person1 = checkEligibility(22);

let person2 = checkEligibility(16);

console.log("Person 1 : " + person1);
console.log("Person 2 : " + person2);