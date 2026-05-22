
//let adder = require('./math').adder;  //gives a single function
const math = require('./math')  //gives everything that was exported from the module
import{adder as someFancierName, PI} from "./newMath.mjs";


//use destructuring, picking out one function by {} around subber
const {subber} = require('./math');

let sum = adder(4, 5);
console.log(`Sum: ${sum}`);

//let difference = math.subber(4, 5);
let difference = subber(4, 5);  //uses the destructured subber assignment
console.log(`Diff: ${difference}`);

let quotient = math.divver(16, 4)
console.log(`Quotient: ${quotient}`);

//adder = require('./math').adder;    //a single function

math.math();

//common module format = old-style Node requires statements (.js files)
//ESM = EcmaScript Module using export / import (.mjs files)
//and .js and .mjs files don't mix