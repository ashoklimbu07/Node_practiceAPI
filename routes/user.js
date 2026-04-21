const express = require('express');
const router = express.Router();
const users = require('../MOCK_DATA.json');

//get all users data
router.get('/', (req, res) => {
    res.status(200).json(users);
});

//get a user by id
router.get('/:id', (req, res) => {
    const id = req.params.id; 
    const user = users.find(user => user.id === parseInt(id));
    res.status(200).json(user);
});

// post new user
router.post('/', (req, res) => {
    const { first_name, last_name, email, gender } = req.body;
    const newUser = { id: users.length + 1, first_name, last_name, email, gender };
    users.push(newUser);
    res.status(201).json(newUser);
});


module.exports = router;