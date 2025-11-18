// seed/seed.js
const mongoose = require("mongoose");
const Company = require("../models/company");        // your Company model
const companydata = require("../companydata")  // your big array (no id)
require("dotenv").config();

async function seedDB() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");

    // ALWAYS DELETE ALL EXISTING DATA (this is what you want)
    const deleted = await Company.deleteMany({});
    console.log(`Deleted ${deleted.deletedCount} existing companies`);

    // Insert fresh data every time
    const inserted = await Company.insertMany(companydata);
    console.log(`Successfully inserted ${inserted.length} new companies!`);

    // Close connection
    mongoose.connection.close();
    console.log("Seeding complete! Connection closed.\n");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    mongoose.connection.close();
    process.exit(1);
  }
}

// Run it
seedDB();