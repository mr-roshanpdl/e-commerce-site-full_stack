const express = require('express');
const router = express.Router();

const userModel = require('../models/product.model');

router.get('/', async (req, res) => {
  const user = await userModel.create({
    fullname: "harsh",
    email: "harsh@harsh.com",
    password: "Harsh@123",
  })

  res.render('index', {user: user.fullname})
});


module.exports = router 