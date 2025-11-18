const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
  name: { type: String, required: true },
  logo: String,
  location: String,
  industry: String,
  size: String,
  rating: Number,
  website: String,
  description: String,
});

module.exports = mongoose.model("Company", companySchema);
