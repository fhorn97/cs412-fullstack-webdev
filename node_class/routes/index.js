const express = require('express');
const router = express.Router(); ///loads a router from express

/* GET home page. */
/*
router is saying it will respond to any get requests
...and when it matches this url '/' im going to run that function
express is saying: whats the url, does it match, now run this function
 */
/*
- this is index.js, i've mounted it at the top level of the website
(in app.js at its app.use it is '/'
 */


// router.get('/', function(req, res, next) {
//   res.render('index',
//       {
//         title: 'Express',
//         name: 'Frazier'
//       });
// });
//
// router.get('/foo', function(req, res, next) { ///https://localhost:3000/foo
//   res.send('respond with a resource');
// });

///ONE WAY TO WRITE ROUTES
///this makes sense if you have many diff routes all on same method (GET etc); see users.js for other way
router.get('/', function(req, res, next) {
    res.render('index', {title: 'BARE'});
});
router.get('/foo', function(req, res, next) {
    res.render('index', {title: 'FOO'});
});
router.get('/bar', function(req, res, next) {
    res.render('index', {title: 'BAR'});
});

module.exports = router;
