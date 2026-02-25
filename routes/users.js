const express = require('express');
const route = express.Router();
const usersControllers = require('../controllers/usersControllers');

route.get('/getAllUsers', usersControllers.getAllUsers);
route.post('/create', usersControllers.create);
route.get('/getUserById/:id', usersControllers.getUserById);
route.put('/update/:id', usersControllers.update);
route.delete('/delete/:id', usersControllers.delete);




module.exports = route;