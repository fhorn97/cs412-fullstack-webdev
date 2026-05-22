///app.js is like every other js file --> it runs top to bottom just like python --> runs everytime a request comes in

const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');
const fxRouter = require('./routes/currency');
const demoRoutes = require('./routes/paramDemo')
const app = express();

// view engine setup
///app.set means set this variable
app.set('views', path.join(__dirname, 'views')); ///views is folder to put all frontend views into
app.set('view engine', 'pug'); ///pug is way to create webpage from the backend

///app.use defines middleware
///sits b/w incoming request and outgoing response (sth magic happens in middle)

///app.use defines what happens to request in exact order
///THESE RUN IN ORDER OF APPEARANCE
app.use(logger('dev')); ///anytime using app.use means we are plugging something in

///build a new logging middleware function
app.use((req, res, next) => { ///next is next middleware function to run in this chain
  console.log(`On the request: ${req.url}`)
  next(); //only time need next is if u r in middleware doing chain of fn's and u need next fn in chain
})

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

///these are mount points for urls
app.use('/', indexRouter); ///express middleware, matching URLS; match for top level url; http://localhost:3000/
app.use('/users', usersRouter);
app.use('/fx', fxRouter);
app.use('/node_class', demoRoutes); //change route to node_class for hw

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
