require('dotenv').config();
const express = require('express')
const app = express()
const connectDB = require('./config/db');
const userRouter = require('./routes/userRoutes');
const errorHandler = require('./middleware/errorHandler');
const movieRouter = require('./routes/movieRoutes');

//Middlewares
app.use(express.json());
app.use(express.urlencoded({extended : true}));


//Routes
app.use('/api/auth', userRouter);
app.use('/api/movies',movieRouter);



app.use(errorHandler);
(async () => {
    await connectDB();
    app.listen(process.env.PORT, () => {
        console.log('Server started');
    })
})()


