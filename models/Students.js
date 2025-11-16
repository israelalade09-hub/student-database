 const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const studentSchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  age: {
    type: Number,
    required: true,
  },
  course : {
    type: String,
    required: true,
  },
  id : {
    type: String,
    required: true,
    unique: true,
  }
   },
   { timestamps: true });


module.exports = mongoose.model('Student', studentSchema);