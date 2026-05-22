const express = require('express');
const router = express.Router();

/* GET users listing. */
/*
notice this is same url as in index.js; bc the matching URL's are RELATIVE
to the mount point set in app.js.
- this is users.js, i've mounted it on '/users'
 */

router.get('/', function(req, res, next) { //localhost:3000/users
  res.send('respond with a resource (this is the \'bare\' url');
});
router.get('/foo', function(req, res, next) { ///https://localhost:3000/users/foo
  res.send('respond with a resource');
});
router.put('/demo', (req, res, next) => { //localhost:3000/users
    res.send('an alternate way to respond to a PUT'); ///doing res.send, res.render stops the chain of processing
    // res.render('index'); //this causes an error bc we're done already
    console.log(`Does this print`)
});

///below is really 4 functions chained together, it looks at them in turn
///Makes sense if you have a single URL and many diff methods (GET, POST, etc)
router.route('/demo') //these will be on localhost:3000/users/demo
    .get((req, res, next) => {
      res.send('this was a GET')
    })
    .post((req, res, next) => {
      res.send('this was a POST')
    })
    .put((req, res, next) => {
      res.send('this was a PUT')
    })
    .delete((req, res, next) => {
      res.send('this was a DELETE')
    })

module.exports = router;
