
//single line functions
// = means you can't reassign say to another function
// => means send whatevers in param list to body of function
const say = (message) => console.log(`Hey now, ${message}`); //with params
const say2 = () => console.log(`Hey now`); //without params or...
const say3 = _ => console.log(`Hey now`); //...this way with no params
say();
//say(' Howard')

//multiline function
const sayLong = (message) => {
    message = message.toUpperCase();
    console.log(`${message}`)
}
sayLong('hey now')

//Take two params, one of them is a decorator function: pass a string, then run decorator on it
const process = (message, decorator) => {
    let processed = decorator(message);
    return processed;
}

//accept a string, and return a string thats been uppercased
const doUp = (message) => message.toUpperCase();
console.log(`${process('this is in lower case', doUp)}`)

console.log(`${process('this is also in lower case', 
    (message) => message.toUpperCase()  //this is an unnamed (lambda) function
)}`)



