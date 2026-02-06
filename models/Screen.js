const mongoose = require('mongoose')

const screenSchema = new mongoose.Schema({
    name : {
        type:String,
        required:true,
    },
    seats:{
        type:Number,
        required:true,
    },
    type:{
        type:String,
        required:true,
    },
    theater:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Theater',
    },
},{timestamps:true});

const Screen = mongoose.model('Screen', screenSchema);

module.exports = Screen;