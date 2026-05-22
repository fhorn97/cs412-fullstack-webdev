const {describe, it} = require('mocha');
const {expect} = require('chai')

const alpha = require('../ps1/PS1.P1').alpha;
const mathFunction = require('../ps1/PS1.P2').mathFunction;
const FunctionP3 = require('../ps1/PS1.P3').FunctionP3;

describe('This is testing for Problem Set 1', () => {

    //p1
    it('should return aaacccdeefgiiiiiiillloopprrssstuux for the input Supercalifragilisticexpialidocious', function () {
        let result = alpha('Supercalifragilisticexpialidocious');
        expect(result).to.be.equal('aaacccdeefgiiiiiiillloopprrssstuux');
    });
    it('should return az for the input za', function () {
        let result = alpha('za');
        expect(result).to.be.equal('za');
    });
    it('should return ehllo for the input hello', function () {
        let result = alpha('hello');
        expect(result).to.be.equal('ehllo');
    });

    //p2
    it('should return 6 for the input 4+2', function () {
        let result = mathFunction('4+2');
        expect(result).to.be.equal('6');
    });
    it('should return 35 for the input 5*7', function () {
        let result = mathFunction('5*7');
        expect(result).to.be.equal('35');
    });
    it('should return 5 for the input 6-1', function () {
        let result = mathFunction('6-1');
        expect(result).to.be.equal('5');
    });
    it('should return 4.5 for the input 9/2', function () {
        let result = mathFunction('9/2');
        expect(result).to.be.equal('4.5');
    });
    //p3-a
    it('should return [‘super’, ‘califragilisti’, ‘cexpialido’, ‘cious’] for the input supercalifragilisticexpialidocious', function () {
        let result = FunctionP3('supercalifragilisticexpialidocious', lambda1);
        expect(result).to.be.equal(['super', 'califragilisti', 'cexpialido', 'cious']);
    });
    it('should return [‘california’, ‘cation’] for the input californiacation', function () {
        let result = FunctionP3('californiacation', lambda1());
        expect(result).to.be.equal(ehllo);
    });
    it('should return an array for any input', function () {
        let result = FunctionP3('hello', lambda1);
        expect(result).to.be.equal(ehllo);
    });


    //p3-b
    it('should return an object for any input ', function () {
        let result = FunctionP3('supercalifragilisticexpialidocious', lambda2);
        expect(result).to.be.a('object');
    });
    it('should return an object with the property originalString for the input supercalifragilisticexpialidocious', function () {
        let result = FunctionP3('supercalifragilisticexpialidocious', lambda2);
        expect(result).to.have.property('originalString');
    });
    it('should return supercalifragilisticexpialidocious for the value of property originalString when input is supercalifragilisticexpialidocious', function () {
        let result = FunctionP3('supercalifragilisticexpialidocious', lambda2);
        expect(result.originalString).to.be.equal('supercalifragilisticexpialidocious');
    });

})