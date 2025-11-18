// routes/company.routes.js
const express = require("express");
const router = express.Router();
const Company = require("../models/company");

// 1. GET ALL COMPANIES → http://localhost:5000/api/companies
router.get("/", async (req, res) => {
  try {
    const companies = await Company.find();
    res.status(200).json({
      success: true,
      count: companies.length,
      data: companies,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// 2. INSERT ONE COMPANY → http://localhost:5000/api/companies/insertone
router.post("/insertone", async (req, res) => {
  try {
    const company = new Company(req.body);
    const saved = await company.save();
    res.status(201).json({
      success: true,
      message: "Company added successfully!",
      data: saved,
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// 3. INSERT MANY COMPANIES → http://localhost:5000/api/companies/insertbulk
router.post("/insertbulk", async (req, res) => {
  try {
    if (!Array.isArray(req.body) || req.body.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please send an array of companies in the request body",
      });
    }

    const inserted = await Company.insertMany(req.body);
    res.status(201).json({
      success: true,
      message: `${inserted.length} companies inserted successfully!`,
      count: inserted.length,
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// 4. DELETE ALL COMPANIES → http://localhost:5000/api/companies/deleteall
router.delete("/deleteall", async (req, res) => {
  try {
    const result = await Company.deleteMany({});
    res.status(200).json({
      success: true,
      message: "All companies deleted!",
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Optional: Delete one by ID (if you want later)
// router.delete("/deleteone/:id", async (req, res) => { ... }

module.exports = router;