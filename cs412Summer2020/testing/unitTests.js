// dont forget to set the test up in webstorm "run" menu
// mocha runs js
// chai an insertion library

//const math = require('./math')
const {describe, it} = require('mocha');    //unit test is called it
const {expect} = require('chai')    //chai.js for docs (individual tests)
const {adder} = require('../modules/math');

describe('High level addition testing', () => {

    //set up initial conditions for the test, if there are any

    //Set up individual unit tests
    it('should return 42 for inputs of 40, 2', function () {
        let sum = adder(40, 2);
        expect(sum).to.be.equal(42);
    });
    it('should return 42 for inputs of 2, 40', function () {
        let sum = adder(2, 40);
        expect(sum).to.be.equal(42);
    });
    it('should return a Number type', function () {
        let sum = adder(40, 2);
        expect(sum).to.not.be.NaN;  //NaN = Not a Number
    });
})