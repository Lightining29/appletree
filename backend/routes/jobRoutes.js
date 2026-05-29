const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const { getDbStatus } = require('../db');
const { auth, adminOnly } = require('../middleware/authMiddleware');

// Seed jobs for memory fallback
let memoryJobs = [
  {
    _id: "mem_job_1",
    title: 'Senior MERN Stack Developer',
    department: 'Engineering',
    location: 'Remote (US/India)',
    type: 'Full-time',
    description: 'We are seeking an expert developer proficient in Node, React, Express, MongoDB, and Tailwind/CSS styling who can build ultra-premium web interfaces.',
    createdAt: new Date()
  },
  {
    _id: "mem_job_2",
    title: 'AI & Automation Workflow Architect',
    department: 'Engineering / Research',
    location: 'Remote',
    type: 'Full-time',
    description: 'Design and build LLM pipelines, autonomous agent triages, and API orchestrations to automate startup workloads.',
    createdAt: new Date()
  },
  {
    _id: "mem_job_3",
    title: 'UI/UX Visual Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Part-time / Contract',
    description: 'Craft pixel-perfect, glassmorphic mockups, smooth visual designs, and dynamic CSS layouts that set new industry standards.',
    createdAt: new Date()
  }
];

// @route   GET api/jobs
// @desc    Get all jobs
// @access  Public
router.get('/', async (req, res) => {
  try {
    if (getDbStatus()) {
      const jobs = await Job.find().sort({ createdAt: -1 });
      return res.status(200).json({ success: true, data: jobs, source: 'database' });
    } else {
      return res.status(200).json({ success: true, data: memoryJobs, source: 'memory' });
    }
  } catch (err) {
    console.error('Fetch jobs error:', err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   POST api/jobs
// @desc    Post a new job
// @access  Private/Admin
router.post('/', [auth, adminOnly], async (req, res) => {
  try {
    const { title, department, location, type, description } = req.body;

    if (!title || !department || !location || !type || !description) {
      return res.status(400).json({ success: false, error: 'Please provide all required fields' });
    }

    if (getDbStatus()) {
      const newJob = new Job({ title, department, location, type, description });
      await newJob.save();
      return res.status(201).json({ success: true, data: newJob, source: 'database' });
    } else {
      const newJob = {
        _id: 'mem_job_' + Math.random().toString(36).substr(2, 9),
        title,
        department,
        location,
        type,
        description,
        createdAt: new Date()
      };
      memoryJobs.unshift(newJob);
      return res.status(201).json({ success: true, data: newJob, source: 'memory' });
    }
  } catch (err) {
    console.error('Post job error:', err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

module.exports = router;
