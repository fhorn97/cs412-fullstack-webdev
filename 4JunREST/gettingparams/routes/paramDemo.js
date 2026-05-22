//Demo file to illustrate how to grab params off a URL
const express = require('express');
const router = express.Router(); //instantiate router

//pattern match: look at incoming url, if see putDemo it will match

router.route('/paramDemo') //matches http://localhost:3000/demo/getDemo on a GET
// when match putDemo on get, run a function
.get((req, res, next) => {
    console.table(`In putDemo with ${req.query}`);
    res.send(`paramDemo complete (GET), it said: ${req.query.message}, ${req.query.ending}`);
    //next() not needed, because res.send ends the chain / connection
    //remember it this way: we are sending a query string (Start with ?), so req.query
})

.post((req, res, next) => {
    console.log(`In paramDemo (POST)`)
    res.send(`paraDemo complete (POST), firstName = ${req.body.firstName}`);
})

module.exports = router;

//REST:
//Create - POST (usually from an HTML form)
//Read - GET
//Update - PUT
//Delete - DELETE