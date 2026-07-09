const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  image: Buffer,
  name: String,
  price: Number,
  discont: {
    type: Number,
    default: 0,
  },
  bgcolor: String,
  panelcolor: String,
  textcolor: String,
});


module.exports = mongoose.model('product', productSchema);