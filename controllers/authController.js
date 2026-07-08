const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');
const userModel = require('../models/user.model');
const { generateToken } = require('../utils/generateToken');
module.exports.registerUser = async (req, res) => {
  try {
    const { fullname, email, password } = req.body;
    let existingUser = await userModel.findOne({email});
    if(existingUser){
      return res.status(400).json({
        status: "Failed to create an Account",
        reason: "User already exists in database"
      });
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
      return res.status(201).json({user});
  
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ error: "Internal Server Error" })
  }
}