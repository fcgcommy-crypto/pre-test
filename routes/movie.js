var express = require('express');
var myMovie = require('../model/movie');
var router = express.Router();


router.get('/', (req, res) => {
    myMovie.find().sort({ createAt: -1 })
        .then((result) => {
            res.render('movie', { mytitle: 'movie' , movies : result })
        })
        .catch((err) => {
            console.log(err)
        })

})



router.post('/insert', (req, res) => {
    const movie = new myMovie(req.body)
    res
    movie.save()
        .then((result) => {
            res.redirect('/movies')
        })
        .catch((err) => {
            console.log(err)
        })

})

module.exports = router