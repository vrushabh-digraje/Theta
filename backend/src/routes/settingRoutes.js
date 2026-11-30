import express from 'express';
import { EmailSetting } from '../models/EmailSetting.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Default template configuration
const DEFAULT_APPLICATION_TEMPLATE = {
  key: 'application_auto_reply',
  title: 'Job Candidate Auto-Reply Email',
  isEnabled: true,
  senderName: 'THETA HR Department',
  replyTo: 'careers@thetacontrols.com',
  subject: 'Application Received - {job_title} | THETA Controls',
  body: 'Dear {candidate_name},\n\nThank you for your interest in joining THETA Controls & Systems. We have safely received your profile and resume for the role of {job_title}.\n\nOur talent acquisition team will review your qualifications against our engineering benchmarks. If shortlisted, we will reach out to you directly to schedule an interview.\n\nBest regards,\nTHETA Controls HR Team\nPune, India',
};

// GET /api/settings/email - Get email setting (protected)
router.get('/email', protect, async (req, res) => {
  try {
    let setting = await EmailSetting.findOne({ key: 'application_auto_reply' });
    if (!setting) {
      setting = await EmailSetting.create(DEFAULT_APPLICATION_TEMPLATE);
    }
    return res.json({ success: true, data: setting });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/settings/email - Update email setting (protected)
router.put('/email', protect, async (req, res) => {
  try {
    const { isEnabled, senderName, replyTo, subject, body } = req.body;

    let setting = await EmailSetting.findOne({ key: 'application_auto_reply' });
    if (!setting) {
      setting = new EmailSetting({ ...DEFAULT_APPLICATION_TEMPLATE, key: 'application_auto_reply' });
    }

    if (typeof isEnabled === 'boolean') setting.isEnabled = isEnabled;
    if (senderName !== undefined) setting.senderName = senderName;
    if (replyTo !== undefined) setting.replyTo = replyTo;
    if (subject !== undefined) setting.subject = subject;
    if (body !== undefined) setting.body = body;

    await setting.save();
    return res.json({ success: true, message: 'Email settings updated successfully', data: setting });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
