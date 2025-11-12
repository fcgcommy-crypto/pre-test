
const mongoose = require ('mongoose')
const Schema = mongoose.Schema
const movieschema = new Schema({
    Movie_name : {
        type : String,
        required : true
    },
    year : {
        type : String,
        required : true
    },
    Running_Time : {
        type : String,
        required : true
    }
}, {timestamps: true})

const myMovie = mongoose.model('Movie',movieschema)
module.exports = myMovie
