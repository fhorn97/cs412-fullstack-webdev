const express = require('express');
const router = express.Router();
const request = require('request');

router.get('/rates', (req, res, next) => { ///https://localhost:3000/fx/rates
    const options = {
        'method': 'GET',
        'url': 'http://api.currencylayer.com/live?access_key=2b218fd9ca3cdb340b89a2a3bd857e4c&currencies=USD, EUR&format=1',
    };
    request(options, function (error, response) {
        if (error) throw new Error(error);
        console.log(response.body);
        res.render('currency', JSON.parse(response.body));
    });
})

module.exports = router;