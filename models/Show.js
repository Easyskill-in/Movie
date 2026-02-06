const mongoose = require('mongoose')
const showSchema = new mongoose.Schema({
    movie:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Movie',
    },
    theater:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Theater',
    },
    screen:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Screen',
    },
    showDate:{
        type:Date,
        required:true,
    },
    showTime:{
        type:String,
        required:true,
    },
    price:{
        type:Number,
        required:true,
    }
},{timestamps:true});

const Show = mongoose.model('Show', showSchema);
module.exports = Show;