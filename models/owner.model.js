const mongoose = require('mongoose');

const ownerSchema = new mongoose.Schema({
  fullname: {
    type: String,
    trim: true,
    minLength: 4,
  },
  email: String,
  password: String,
  products: {
    type: Array,
    default: [],
  },
  profilepic: String,
  gstin: Number,
});


module.exports = mongoose.model('owner', ownerSchema);