const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  image: {
    type: String,
  },
  name: String,
  price: Number,
  discont: {
    type: Number,
    default: 0,
  },
  bgcolor: String,
  panelcolor: {
    type: String,
    default: [],
  },
  textcolor: String,
});


module.exports = mongoose.model('product', productSchema);