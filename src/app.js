const express = require('express');
const authRouter = require("./routers/auth.route");
const morgan = require('morgan');
const cookieParser = require('cookie-parser');

const app = express();
app.use(express.json())
app.use(morgan('dev'))
app.use(cookieParser())


app.use('/api/auth', authRouter)



module.exports = app;