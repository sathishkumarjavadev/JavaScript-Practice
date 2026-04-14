let employee = [
  { empName: "sathish", salary: 10000 },
  { empName: "nithish", salary: 20000 },
  { empName: "santhosh", salary: 21663 },
];
let filtereddata = employee.filter((val) => val.salary > 10000);
//   .fill({ id: 1, name: "sasas" });
// employee.filter((val) => console.log(val));
console.log(filtereddata);

console.log("the above method is done using filterdata method");

let filtereddatabyfind = employee.find((val) => {
  return val.salary > 10000;
});
console.log(filtereddatabyfind);
console.log("the above method is done using find method");
