const mongoose = require('mongoose');
const { connect } = require('node:http2');
const ConnectDB= mongoose.connect(process.env.CON_STR)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB', err));

module.exports = ConnectDB;