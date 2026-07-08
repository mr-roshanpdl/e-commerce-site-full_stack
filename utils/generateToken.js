const jwt = require('jsonwebtoken');

function generateToken( user ) {
  return jwt.sign({email: user.email, userId: user._id}, `${process.env.JWT_key}`);
}


module.exports.generateToken = generateToken

