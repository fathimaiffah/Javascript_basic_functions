function checkResult(marks) {

    if (marks >= 50) {

        return "Pass";

    } else {

        return "Fail";
    }
}

let result1 = checkResult(75);
let result2 = checkResult(35);

console.log("Student 1 : " + result1);
console.log("Student 2 : " + result2);