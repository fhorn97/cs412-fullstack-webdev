//demo file on how to grab params off a url

const express = require('express');
const router = express.Router();

router.route('/paramDemo')
.get((req, res, next) => {
    console.table(`In getDemo with ${req.body}`);
    //res.send(`paramDemo complete (GET), it said: ${req.query.message}, ${req.query.ending}`);
    //replace res.send with res.render to build an html file w pug
    let list = ['orange', 'green', 'blue', 42];
    res.render('index',
        {
            title: 'Our amazing demo',
            list: list,
            deepObj: {
                firstItem: 'string 1',
                secondItem: 'string 2',
                thirdItem: 'string 3'
            }
        });

    //next() not needed because res.send ends the chain / connection
    //Remember it this way: you are sending a query string (Start w ?), so req.query
})
    .post((req, res, next) => {
        console.log(`In paramDemo (POST)`)
        res.send(`paramDemo complete (POST), firstName = ${req.body.firstName}`);
    })
module.exports = router;


//REST
// Create - POST (usually from an html form)
// READ - GET
// Update - PUT
// Delete - DELETE