function calculateSalary(basicSalary, allowance) {

    let totalSalary = basicSalary + allowance;

    return totalSalary;
}

let employee1 = calculateSalary(45000, 5000);

let employee2 = calculateSalary(60000, 8000);

let employee3 = calculateSalary(35000, 3000);

console.log("Arun Salary : Rs. " + employee1);
console.log("Riya Salary : Rs. " + employee2);
console.log("Kamal Salary : Rs. " + employee3);