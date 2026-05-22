//some example generator - they work with iterables
//my understanding - fat arrow notation doesn't work w current release of node

function * listGen() {

    yield 1; // = yield = spit next value out
    yield 2;
    yield 3;

}

//Use next() on generator to yield next result

const x = listGen();
let result = x.next();

while (!result.done) {
    console.log(`Result: ${result.value}, Done ${result.done}`)
    result = x.next();
}
let results = [...x]
console.log(`The generator returned ${results}, type of results is ${typeof (results)}`)

// const x = listGen();
// console.log(`x: ${x}`);
// const result = x.next();
// console.log(`Result: ${result.value}, Done: ${result.done}`)
// const result = x.next();
// console.log(`Result: ${result.value}, Done: ${result.done}`)
// const result = x.next();
// console.log(`Result: ${result.value}, Done: ${result.done}`)
// const result = x.next();
// console.log(`Result: ${result.value}, Done: ${result.done}`)
// console.log(`Next value: ${x.next()}`)