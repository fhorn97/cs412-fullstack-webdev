const app = require('../app');
const chai = require('chai');
const mocha = require('mocha');
const chaiHTTP = require('chai-http'); // has a dependency on mocha
const {expect} = chai;
const {describe} = mocha;

chai.use(chaiHTTP);

describe('WX API', () => {
    it('should return 200 success code', function (done) {
        //need a handler for this request
        //similar to starting up www file that creates http server
        //need to tell it what is the handlers for incoming requests (its going to be application itself)
        chai.request(app)
            //this will start stream so we start to get response from the stream
            .get('/current')
            .end((err, response) => {
                expect(response).to.have.status(200);
                //expect(response.body.message).not.to.include('fred');
                done(); //use this when have http req in chai or mocha test suite to let chai test know we're complete and that closes the stream (like calling .json on obj)
            })
    });
})