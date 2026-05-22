function* arrayElements () {
    yield [5, 4, 3, 2, 1]
}

function* someValues() {
    const ae = arrayElements();
    yield ae.next()
}

const values = someValues();
let val = values.next()
val = ae.next();


/*
p1
- 1 gen spitting out fibs
- 2nd checking to see if even
can use modulus math, use mod2 to check if even or not


p2
trick is that a string is an iterable bc is an array of iterables

p3
not a generator problem
wanted us to play with the map fn
-have array, feed each value of array into that fn and its .map that does it
-can be done in one line

 */