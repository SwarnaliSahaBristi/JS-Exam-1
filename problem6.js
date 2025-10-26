/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
var salary = startingSalary;
//write your code here
for(let i = 1; i <=experience; i++){
    salary = salary+ salary * (5/100);
}

console.log(salary.toFixed(2));

