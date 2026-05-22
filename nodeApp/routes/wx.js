const fetch = require('node-fetch');
const express = require('express');
const router = express.Router();
const CONFIG = require('../configs/openWeatherMapAPI'); //in routes so go up directory, then into configs, then into openWeatherMapAPI file

//our server; routes we are going to respond to
router.route('/current')
    .get(async (req, res, next) => { //use fetch so its an async function
        //use fetch to hit that url, and pull back some data for me
        let result = await fetch(CONFIG.url + '?q=boston&units=metric&appid=' + CONFIG.key);
        let weather = await result.json()
        //res.send({city: weather.name, temperature: weather.main.temp});
        res.render('wx', {title: 'Today in Weather!', city: weather.name, temperature: weather.main.temp})
    })
    .post(async(req, res, next) => {
        let result = await fetch(CONFIG.url + '?q=' + req.body.city + '&units=metric&appid=' + CONFIG.key);
        let weather = await result.json()
        res.render('wx', {title: 'Today in Weather!', city: weather.name, temperature: weather.main.temp})
    })
module.exports = router;


//This came from Postman...
// var request = require('request');
// var options = {
//     'method': 'GET',
//     'url': CONFIG.url + '?q=boston&appid=' + CONFIG.key,
//     'headers': {
//     }
// };
// request(options, function (error, response) {
//     if (error) throw new Error(error);
//     console.log(response.body);
// });