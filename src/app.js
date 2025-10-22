const express = require("express");
const morgan = require('morgan')


const path = require('path')

const app = express();
app.use(morgan('dev'))

app.set('view engine', 'ejs')
// Ensure Express looks for views in the src/views directory
app.set('views', path.join(__dirname, 'views'))

app.post('/api/auth/register', (req, res) => {
    res.status(201).json({message: "User registered successfully"})
})

app.get('/', (req, res) => {
    res.render('index', {message: "Hello World"})
})

module.exports = app;
