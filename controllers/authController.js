
const bcrypt = require('bcrypt');
const userModel = require('../models/user.model');
const { generateToken } = require('../utils/generateToken');

module.exports.registerUser = async (req, res) => {
  try {
    const { fullname, email, password } = req.body;
    let existingUser = await userModel.findOne({email});
    if(existingUser){
      return req.flash('error', 'user already exist');
    }

    let salt = await bcrypt.genSalt(10);
    let hashedPassword = await bcrypt.hash(password, salt);
    let user = await userModel.create({
        fullname,
        email,
        password: hashedPassword
      });
      let token = generateToken(user);
      res.cookie('token', token,{
        httpOnly: true, // Recommended for security
        secure: process.env.NODE_ENV === 'production'
      });
      return res.redirect('/');
  
  } catch (error) {
    console.log(error.message);
    return req.flash('err', 'Internal server error')
  }
}

module.exports.loginUser = async (req, res) => {
  try {
    const {email, password} = req.body;

    let user = await userModel.findOne({email});

    if(!user) return res.send('Email or password incorrect');

    const isMatch = await bcrypt.compare(password, user.password);
    
    if(!isMatch){
      return res.status(401).json({ message: "Invalid email or password" });
    }
    let token = generateToken(user);
    res.cookie('token', token);
    return res.redirect('/shop');
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

module.exports.logout = async (req, res) => {
  res.cookie('token', '');
  res.redirect('/')  
}