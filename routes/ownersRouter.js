const express = require('express');
const router = express.Router();

const ownerModel = require('../models/owner.model');

if (process.env.NODE_ENV === 'development') {
  router.post('/create', async(req, res) => {
    let owners = await ownerModel.find();
    if(owners.length > 0) {
      return res.status(503).json({message: "You're not allowed to access this page"});
    }
    
    let {fullname, email, password} =  req.body

    let createdOwner = await ownerModel.create({
      fullname,
      email,
      password,
    })
    res.status(500).send(createdOwner)
  });
}

router.get('/admin', async (req, res) => {
  let success = req.flash("success")
  res.render('createproducts', {success})
});


module.exports = router 