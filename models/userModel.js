const mongoose = require('mongoose');
const GeoSchema = new mongoose.Schema({
  lat: { type: String, required: true },
  lng: { type: String, required: true }
}, { _id: false });

const AddressSchema = new mongoose.Schema({
  city: { type: String, required: true },
  zipcode: { type: String, required: true },
  geo: { type: GeoSchema, required: true }
}, { _id: false });

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  company: { type: String },
  address: { type: AddressSchema, required: true }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
