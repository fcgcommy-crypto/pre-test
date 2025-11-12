var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var mongoose = require('mongoose')


//var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var movierouter = require('./routes/movie');

const { error } = require('console');
var app = express();

//connect Mongodb
var dbURI = 'mongodb://localhost:27017/labfinaltest'

mongoose.connect(dbURI)
  .then((result) => app.listen(3000))
  .catch((err) => console.log(err))

// Middleware สำหรับ Bootstrap และไฟล์ static
app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules/bootstrap/dist')));
app.use(express.static(path.join(__dirname, 'public')));

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Routes
//app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/movies', movierouter);


app.use(function(req, res, next) {
  res.status(404);
  res.send('<h1>404 Not Found</h1><p>The page you are looking for does not exist.</p>');
});

// Error handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error', { error: err });
});



// Start server
//const PORT = 3000;
//app.listen(PORT, () => {
 // console.log(`Server running at http://localhost:${PORT}`);
//});
