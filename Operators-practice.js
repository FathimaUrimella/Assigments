/*let employeeName="Rahul";
let monthlySalary=45000;
let annualSalary=monthlySalary*12;
let monthlyBonus=monthlySalary*0.1;
let totalMonthlySalary=monthlySalary+montlhyBonus;
console.log("Employee Name is :",employeeName);
console.log("Monthly Salary is :",monthlySalary);
console.log("Annual Salary is :",annualSalary);
console.log("Monthly Bonus is :",monthlyBonus);
console.log("Total Monthtly Salary is:",totalMonthlySalary);
console.log("Annual Salary Data type is :",typeof annualSalary); 

let laptopPrice=45000;
let laptopQuantity=3;
let mousePrice=800;
let mouseQuantity=2;
let totalLaptopCost=laptopPrice*laptopQuantity;
let totalMouseCost=mousePrice*mouseQuantity;
let grandTotal=totalLaptopCost+totalMouseCost;
let remainder=grandTotal%1000;
let powerResult=2**5;
console.log("Laptop Total:",totalLaptopCost);
console.log("Mouse Total:",totalMouseCost);
console.log("Grand Total:",grandTotal);
console.log("Remainder:",remainder);
console.log("Power Result:",powerResult);

let salary=50000;
console.log("Initial Salary:",salary);
salary+=5000;
console.log("After Increment:",salary);
salary-=2000;
console.log("After Deduction: ",salary)
salary*=2;
console.log("After Multiplication:",salary);
salary/=2;
console.log("After Division: ",salary);  

let enteredUserId = 101;
let registeredUserId = "101";
let enteredAge = 25;
let minimumAge = 18;
let enteredPassword = "Test123";
let registeredPassword = "Test123";
console.log(enteredUserId==registeredUserId);
console.log(enteredUserId===registeredUserId);
console.log(enteredUserId!=registeredUserId);
console.log(enteredUserId !== registeredUserId);
console.log(enteredAge>minimumAge);
console.log(enteredAge<minimumAge);
console.log(enteredAge>=minimumAge);
console.log(enteredAge<=minimumAge);
console.log(enteredPassword===registeredPassword);

let employeeAge = 25;
let minimumAge = "18";
let employeeSalary = 30000;
let minimumSalary = 25000;
let ageEligible = employeeAge>=Number(minimumAge);
let salaryEligible = employeeSalary>=minimumSalary;
let registrationAllowed = ageEligible && salaryEligible;
console.log("Age Eligible:", ageEligible);
console.log("Salary Eligible:", salaryEligible);
console.log("Registration Allowed:", registrationAllowed);

let paymentAmount = 6500;
let minimumAmount = 5000;
let paymentStatus = "SUCCESS";
let refundStatus = false;
let amountValid = paymentAmount >= minimumAmount;
let paymentValid =paymentStatus==="SUCCESS";
let refundValid = refundStatus===false;
let orderAllowed = amountValid && paymentValid && refundValid;
console.log("Amount Valid:", amountValid);
console.log("Payment Valid:", paymentValid);
console.log("Refund Valid:", refundValid);
console.log("Order Allowed:", orderAllowed);*/

let studentMarks = 65;
let passingMarks = 40;
let attendance = 80;
let minimumAttendance = 75;
let disqualified = false;
let marksValid = studentMarks >= passingMarks;
let attendanceValid = attendance >= minimumAttendance;
let eligibility = disqualified !== true;

let studentPassed = marksValid && attendanceValid && eligibility;

console.log("Marks Valid:", marksValid);
console.log("Attendance Valid:", attendanceValid);
console.log("Eligibility:", eligibility);
console.log("Student Passed:", studentPassed);



