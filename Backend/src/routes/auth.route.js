const express = require('express');
const router = express.Router();

// importing controllers
const { signup, login, logout } = require('../controllers/auth.controller.js');




router.get("/signup", signup);

router.get("/login", login);

router.get("/logout", logout);



module.exports = router;