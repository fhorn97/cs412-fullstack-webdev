
let employee = {
    name: 'Perry',
    department: 'BUCS',
    salary: 200000,
    mgr: 'bob'
}

//if just interested in 1 thing
//const printDept = employee => console.log(`${employee.department}`)
// const printDept = ({department}) => console.log(`${department}`)
// const printDept = ({salary, department}) => console.log(`${department} ${salary}`)

//does not matter what order the params are in with this construct
const printDept = ({salary: s, department: d, mgr = 'fred'}) => console.log(`${d} ${s} ${mgr}`) //destructuring
printDept(employee)

let [left, right] = [5,7];
console.log(`Left: ${left}`);
[left, right] = [right, left] //reverse the values
console.log(`Left: ${left}`)

//Rest operator
const printName = employee => console.log(`${employee.name}`)
printName(employee)

const printJustName = function (employee, ...bob) { //useful functions on Iterables - for...of (vals) and for...in (keys in a hash or map or object)
    console.log(`${employee.name}`);
    console.table(`${bob}`);
}

printJustName(employee, 200000, 'North Attleboro',
    _ => console.log(`a function`)
    )
console.table(employee)

// let foo = 123;
// let bar = 456;
// let baz = 789;
//
// function summer (arg1, arg2, ...rest) {console.log(arg2)}
// summer(1, 2,3,4,5)

let employeeWithFunc = {
    name: 'Perry',
    department: 'BUCS',
    salary: 200000,
    mgr: 'bob',
    getSalary: function () {return this.salary}
}

//grab a single function out of an object with destructuring
let {getSalary} = {employeeWithFunc}
getSalary()
