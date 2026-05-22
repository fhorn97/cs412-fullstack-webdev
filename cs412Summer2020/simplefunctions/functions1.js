name of function = parameter =>

//return is implied
const adder = (left, right) => left + right; //new es6 style function with 'fat arrows' (from CoffeeScript which is transpiled)

//return NOT implied
const adderr = (left, right) => { //new es6 style with conditionals
    if (left > right) {
        throw new Error('wrong direction')
    }
    return left + right;
}

function adder2(left, right){ //
    return left + right;
}

adder3 = function(left, right) { //old style (es5) notation
    return left + right;
}
console.log(`2 + 40 is ${adder(2, 40)}`) //string interpolation with the ` character
console.log(`2 + 40 is ${adderr(2, 40)}`) //string interpolation with the ` character
console.log('2 + 40 is ' + adder2(2, 40)) //old style
console.log('2 + 40 is', adder3(2, 40)) //old style

console.log(adder); //prints type info

adder; //does not run
adder(4, 20) //parens execute function






