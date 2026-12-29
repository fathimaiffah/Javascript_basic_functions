function calculateGrade(marks) {

    if (marks < 0 || marks > 100) {

        return "Invalid Marks";

    } else if (marks >= 75) {

        return "A";

    } else if (marks >= 65) {

        return "B";

    } else if (marks >= 55) {

        return "C";

    } else if (marks >= 35) {

        return "S";

    } else {

        return "F";
    }
}

let student1 = calculateGrade(85);
let student2 = calculateGrade(68);
let student3 = calculateGrade(58);
let student4 = calculateGrade(45);
let student5 = calculateGrade(25);

console.log("Arun Grade : " + student1);
console.log("Riya Grade : " + student2);
console.log("Kumar Grade : " + student3);
console.log("Sara Grade : " + student4);
console.log("Ravi Grade : " + student5);