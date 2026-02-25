
const express = require('express');
const app = express();
const cors = require('cors');
require('dotenv').config();
require('./config/dbConn');


const port = 3000;
const users = require('./routes/users');

app.use(cors({
  origin: 'http://localhost:4200',  // allow Angular app
  credentials: true                // allow cookies if using authentication
}));
app.use(express.json());
app.use('/api/', users);


app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});