require('dotenv').config();
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

require('./app_server/models/db.js');

var indexRouter = require('./app_server/routes/index');
var usersRouter = require('./routes/users');
var apiRouter = require('./app_api/routes/index');


var app = express();

var fs = require('fs');
var http = require('http');
var https = require('https');

if (!process.env.RENDER && fs.existsSync('./sslcert/key.pem') && fs.existsSync('./sslcert/cert.pem')) {
  var privateKey  = fs.readFileSync('./sslcert/key.pem', 'utf8');
  var certificate = fs.readFileSync('./sslcert/cert.pem', 'utf8');
  var credentials = {key: privateKey, cert: certificate};

  var httpServer = http.createServer(app);
  var httpsServer = https.createServer(credentials, app);

  httpServer.listen(8000);
  httpsServer.listen(443);
  console.log('HTTP on 8000, HTTPS on 443');
}

// view engine setup
app.set('views', path.join(__dirname,'app_server', 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// --- Passport setup ---
const session = require('express-session');
const passport = require('passport');
const mongoose = require('mongoose');
const User = mongoose.model('User');

app.use(session({
  secret: 'musicAppSecret',
  resave: false,
  saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
// --- end Passport setup --

app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// serve the built Angular files at /build (e.g. /build/browser/main.js)
app.use('/build', express.static(path.join(__dirname, 'app_public', 'build')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
// allow the Angular app to call my API (Angular Lab 2, Exercise 33)
const cors = require('cors');
app.use('/api', cors({
  origin: ['http://localhost:4200', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Origin', 'X-Requested-With', 'Content-Type', 'Accept']
}));

app.use('/api',apiRouter);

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
