var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
// Not using these two route files...
// var indexRouter = require('./routes/index');
// var usersRouter = require('./routes/users');
//remember bc of hoisting if u dont use let or const it will be hoisted to top of doc

const demoRoutes = require('./routes/paramDemo')
var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
//build a new middleware function
//middleware runs one after the other
//that next parameter is next function to run in this middleware chain
//express is router managing all req's coming in
//essentially it is creating link lists of all req's

app.use((req, res, next) => {
  console.log(`On the request: ${req.url}`)
  next();
})

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// app.use('/', indexRouter);
// app.use('/users', usersRouter);
app.use('/demo', demoRoutes); //get a reference to route file and plug into url matching pattern here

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
