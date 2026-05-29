const express = require('express');
const router = express.Router();
const JobApplication = require('../models/JobApplication');
const { getDbStatus } = require('../db');

// In-memory store fallback
let memoryApplications = [
  {
    _id: "mem_app_1",
    name: "John Doe",
    email: "johndoe@gmail.com",
    role: "Senior MERN Stack Developer",
    portfolioUrl: "https://github.com/johndoe-codes",
    resumeText: "Link to resume: https://resume.io/johndoe. Experience: 5 years of React, Node, Express, MongoDB. Built 12 production apps. Strong CSS/SCSS design skills.",
    coverLetter: "I'd love to join AppleTree Infotech because of your innovative projects and high-quality design principles. I specialize in backend efficiency and modern, dynamic React frontend design.",
    status: "Pending",
    createdAt: new Date(Date.now() - 3600000 * 5)
  },
  {
    _id: "mem_app_2",
    name: "Elena Rostova",
    email: "elena.design@behance.net",
    role: "UI/UX Designer",
    portfolioUrl: "https://dribbble.com/elena_pixels",
    resumeText: "Senior Designer with 4 years experience designing SaaS, fintech, and web apps. Expert in Figma, high-fidelity mockups, glassmorphic UI systems, and interactive micro-animations.",
    coverLetter: "Hi Team! I saw web3task's website design and got super inspired. I want to help AppleTree build similarly beautiful and interactive websites for clients worldwide.",
    status: "Reviewed",
    createdAt: new Date(Date.now() - 3600000 * 48)
  }
];

// @route   POST api/careers
// @desc    Submit a job application
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { name, email, role, portfolioUrl, resumeText, coverLetter } = req.body;

    if (!name || !email || !role || !resumeText) {
      return res.status(400).json({ success: false, error: 'Please provide name, email, role, and resume information.' });
    }

    if (getDbStatus()) {
      const newApp = new JobApplication({
        name,
        email,
        role,
        portfolioUrl,
        resumeText,
        coverLetter
      });
      await newApp.save();
      return res.status(201).json({ success: true, data: newApp, source: 'database' });
    } else {
      const newApp = {
        _id: 'mem_app_' + Math.random().toString(36).substr(2, 9),
        name,
        email,
        role,
        portfolioUrl,
        resumeText,
        coverLetter,
        status: 'Pending',
        createdAt: new Date()
      };
      memoryApplications.unshift(newApp);
      return res.status(201).json({ success: true, data: newApp, source: 'memory' });
    }
  } catch (err) {
    console.error('Job application submission error:', err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   GET api/careers
// @desc    Get all applications
// @access  Public/Admin (Simulated Auth)
router.get('/', async (req, res) => {
  try {
    if (getDbStatus()) {
      const apps = await JobApplication.find().sort({ createdAt: -1 });
      return res.status(200).json({ success: true, data: apps, source: 'database' });
    } else {
      return res.status(200).json({ success: true, data: memoryApplications, source: 'memory' });
    }
  } catch (err) {
    console.error('Fetch applications error:', err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   PUT api/careers/:id
// @desc    Update application status
// @access  Public/Admin (Simulated Auth)
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, error: 'Status is required' });
    }

    if (getDbStatus()) {
      const app = await JobApplication.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true, runValidators: true }
      );
      if (!app) {
        return res.status(404).json({ success: false, error: 'Application not found' });
      }
      return res.status(200).json({ success: true, data: app, source: 'database' });
    } else {
      const index = memoryApplications.findIndex(a => a._id === req.params.id);
      if (index === -1) {
        return res.status(404).json({ success: false, error: 'Application not found' });
      }
      memoryApplications[index].status = status;
      return res.status(200).json({ success: true, data: memoryApplications[index], source: 'memory' });
    }
  } catch (err) {
    console.error('Update application error:', err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   DELETE api/careers/:id
// @desc    Delete application
// @access  Public/Admin (Simulated Auth)
router.delete('/:id', async (req, res) => {
  try {
    if (getDbStatus()) {
      const app = await JobApplication.findByIdAndDelete(req.params.id);
      if (!app) {
        return res.status(404).json({ success: false, error: 'Application not found' });
      }
      return res.status(200).json({ success: true, message: 'Application deleted from database' });
    } else {
      const index = memoryApplications.findIndex(a => a._id === req.params.id);
      if (index === -1) {
        return res.status(404).json({ success: false, error: 'Application not found' });
      }
      memoryApplications.splice(index, 1);
      return res.status(200).json({ success: true, message: 'Application deleted from memory' });
    }
  } catch (err) {
    console.error('Delete application error:', err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

module.exports = router;
