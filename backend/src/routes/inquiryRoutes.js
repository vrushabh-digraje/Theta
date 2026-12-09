import express from 'express';
import { Inquiry } from '../models/Inquiry.js';
import { protect } from '../middleware/auth.js';
import { sendInquiryEmails } from '../services/emailService.js';

const router = express.Router();

// Company routing lookup map
const COMPANY_EMAIL_MAP = {
  'Theta Controls Private Limited': 'webleads@thetacontrols.com',
  'Theta Networking Solutions Private Limited': 'webleads@thetanetworking.in',
  'Theta Controls and Systems Private Limited': 'webleads@thetacosys.com',
  'Theta Controls & Systems Pvt Ltd': 'webleads@thetacosys.com',
  'Kontrelek Instruments': 'webleads@kontrelek.com',
  'Theta Measurement and Control Solutions Private Limited': 'Sales@tmcs.in',
  'I Don’t Know': 'info@thetacontrols.com',
  'I Don\'t Know': 'info@thetacontrols.com',
};

// POST submit contact inquiry (Public)
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, company, selectedCompany, message } = req.body;

    if (!name || !email || !phone || !message) {
      return res.status(400).json({ success: false, message: 'Please fill all required fields.' });
    }

    const targetEmail = COMPANY_EMAIL_MAP[selectedCompany] || 'info@thetacontrols.com';

    const inquiry = await Inquiry.create({
      name,
      email,
      phone,
      company: company || '',
      selectedCompany: selectedCompany || 'Theta Controls Private Limited',
      targetEmail,
      message,
    });

    // Send emails in background
    sendInquiryEmails(inquiry).catch((err) => {
      console.error('[Inquiry Email Error]:', err.message);
    });

    res.status(201).json({
      success: true,
      data: inquiry,
      message: 'Inquiry received and forwarded to designated desk.',
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// GET all inquiries (Admin)
router.get('/', protect, async (req, res) => {
  try {
    const { status, company, search } = req.query;
    const query = {};

    if (status && status !== 'All') {
      query.status = status;
    }
    if (company && company !== 'All') {
      query.selectedCompany = company;
    }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { message: { $regex: search, $options: 'i' } },
      ];
    }

    const inquiries = await Inquiry.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: inquiries.length, data: inquiries });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PATCH update inquiry status (Admin)
router.patch('/:id/status', protect, async (req, res) => {
  try {
    const { status } = req.body;
    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }

    if (status) inquiry.status = status;
    await inquiry.save();

    res.json({ success: true, data: inquiry, message: 'Inquiry status updated' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// DELETE inquiry (Admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
    if (!inquiry) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }
    res.json({ success: true, message: 'Inquiry removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
