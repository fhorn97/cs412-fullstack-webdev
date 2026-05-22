
//JSON and objects --> JavaScript Object Notation (useful for data transfer, among other things)

//POJO -> Plain old JS object (sometimes Abstract Data Object) ----> just key object pairs inside json var
const employee0 = {
    name: 'Perry',
    department: 'BUCS'
}

const employee = {
    name: 'Perry',
    department: 'BUCS',
    //getName: _ => this.name //underscore just means no input parameters
    //constructor: _ => {}
}

console.log(`Name: ${employee}`)    //[object Object]
//console.log(`Name: ${employee.getName()}`)
console.log(`Name: ${employee.name}`)
console.table(`Name: ${employee}`)

//Now instantiate object
//let anEmployee = new employee()

//haven't used 'new', so no instantiated object and 'this' isnt pointing to anything