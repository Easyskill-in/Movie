const mongoose = require('mongoose');
const bookingSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    show:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Show'
    },
    seats:{
        type:Number,
        required:true,
    },
    totalAmount:{
        type:Number,
        required:true,
    },
    bookingDate:{
        type:Date,
        required:true,
    },
    seatType:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Screen'
    },
    status:{
        type:String,
        enum:['Pending','Confirmed','Cancelled']
    }
})

const Booking = mongoose.model('Booking', bookingSchema);
module.exports = Booking;