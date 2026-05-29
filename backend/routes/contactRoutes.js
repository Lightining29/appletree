const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const { getDbStatus } = require('../db');

// In-memory store fallback
let memoryContacts = [
  {
    _id: "mem_contact_1",
    name: "Alex Rivera",
    email: "alex@startup.io",
    subject: "Custom SaaS Platform Development",
    message: "Hi AppleTree, we are looking to build a multi-tenant SaaS dashboard for our logistics business. We need an MVP in 6 weeks. Do you have availability for a call?",
    status: "Pending",
    createdAt: new Date(Date.now() - 3600000 * 2) // 2 hours ago
  },
  {
    _id: "mem_contact_2",
    name: "Sarah Chen",
    email: "sarah@nexustechnology.com",
    subject: "AI Agent Workflow Automation",
    message: "We want to automate our customer service triage using custom LLM agents and connect it to Zendesk. Looking forward to working with you.",
    status: "Reviewed",
    createdAt: new Date(Date.now() - 3600000 * 24) // 24 hours ago
  }
];

// @route   POST api/contacts
// @desc    Submit a contact inquiry
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, error: 'Please provide all required fields' });
    }

    if (getDbStatus()) {
      const newContact = new Contact({ name, email, subject, message });
      await newContact.save();
      return res.status(201).json({ success: true, data: newContact, source: 'database' });
    } else {
      const newContact = {
        _id: 'mem_contact_' + Math.random().toString(36).substr(2, 9),
        name,
        email,
        subject,
        message,
        status: 'Pending',
        createdAt: new Date()
      };
      memoryContacts.unshift(newContact); // add to top
      return res.status(201).json({ success: true, data: newContact, source: 'memory' });
    }
  } catch (err) {
    console.error('Contact submit error:', err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   GET api/contacts
// @desc    Get all contact inquiries
// @access  Public/Admin (Simulated Auth)
router.get('/', async (req, res) => {
  try {
    if (getDbStatus()) {
      const contacts = await Contact.find().sort({ createdAt: -1 });
      return res.status(200).json({ success: true, data: contacts, source: 'database' });
    } else {
      return res.status(200).json({ success: true, data: memoryContacts, source: 'memory' });
    }
  } catch (err) {
    console.error('Fetch contacts error:', err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   PUT api/contacts/:id
// @desc    Update contact status
// @access  Public/Admin (Simulated Auth)
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, error: 'Status is required' });
    }

    if (getDbStatus()) {
      const contact = await Contact.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true, runValidators: true }
      );
      if (!contact) {
        return res.status(404).json({ success: false, error: 'Inquiry not found' });
      }
      return res.status(200).json({ success: true, data: contact, source: 'database' });
    } else {
      const index = memoryContacts.findIndex(c => c._id === req.params.id);
      if (index === -1) {
        return res.status(404).json({ success: false, error: 'Inquiry not found' });
      }
      memoryContacts[index].status = status;
      return res.status(200).json({ success: true, data: memoryContacts[index], source: 'memory' });
    }
  } catch (err) {
    console.error('Update contact error:', err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   DELETE api/contacts/:id
// @desc    Delete contact inquiry
// @access  Public/Admin (Simulated Auth)
router.delete('/:id', async (req, res) => {
  try {
    if (getDbStatus()) {
      const contact = await Contact.findByIdAndDelete(req.params.id);
      if (!contact) {
        return res.status(404).json({ success: false, error: 'Inquiry not found' });
      }
      return res.status(200).json({ success: true, message: 'Inquiry deleted from database' });
    } else {
      const index = memoryContacts.findIndex(c => c._id === req.params.id);
      if (index === -1) {
        return res.status(404).json({ success: false, error: 'Inquiry not found' });
      }
      memoryContacts.splice(index, 1);
      return res.status(200).json({ success: true, message: 'Inquiry deleted from memory' });
    }
  } catch (err) {
    console.error('Delete contact error:', err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

module.exports = router;
