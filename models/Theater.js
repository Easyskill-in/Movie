const mongoose = require('mongoose')

const theaterSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    location:{
        type:String,
        required:true,
    },
    type:{
        type:String,
        enum:['Open Air', 'Black Box', 'Multiplex']
    },
    avilableScreens:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'Screen'
        }
    ]
}, {timestamps : true});

const Theater = mongoose.model('Theater', theaterSchema);
module.exports = Theater;