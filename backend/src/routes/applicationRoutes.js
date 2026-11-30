import express from 'express';
import path from 'path';
import fs from 'fs';
import { Application } from '../models/Application.js';
import { uploadResume } from '../middleware/upload.js';
import { protect } from '../middleware/auth.js';
import { sendApplicationEmails } from '../services/emailService.js';

const router = express.Router();

// POST submit application (Public)
router.post('/', uploadResume.single('resume'), async (req, res) => {
  try {
    const { jobId, jobTitle, fullName, email, phone, totalExperience, currentCtc, expectedCtc, noticePeriod, linkedin } = req.body;

    if (!fullName || !email || !phone) {
      return res.status(400).json({ success: false, message: 'Name, email, and phone are required fields.' });
    }

    let resumeFileName = '';
    let resumePath = '';
    let resumeFileSize = '';

    if (req.file) {
      resumeFileName = req.file.originalname;
      resumePath = req.file.path;
      resumeFileSize = (req.file.size / (1024 * 1024)).toFixed(2) + ' MB';
    }

    const application = await Application.create({
      jobId: jobId || 'general',
      jobTitle: jobTitle || 'General Application',
      fullName,
      email,
      phone,
      totalExperience: totalExperience || '',
      currentCtc: currentCtc || '',
      expectedCtc: expectedCtc || '',
      noticePeriod: noticePeriod || '',
      linkedin: linkedin || '',
      resumeFileName,
      resumePath,
      resumeFileSize,
    });

    // Send emails in background
    sendApplicationEmails(application, req.file).catch((err) => {
      console.error('[Email Dispatch Error]:', err.message);
    });

    res.status(201).json({
      success: true,
      data: application,
      message: 'Application received and registered successfully.',
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// GET all applications (Admin)
router.get('/', protect, async (req, res) => {
  try {
    const { status, jobId, search } = req.query;
    const query = {};

    if (status && status !== 'All') {
      query.status = status;
    }
    if (jobId && jobId !== 'All') {
      query.jobId = jobId;
    }
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { jobTitle: { $regex: search, $options: 'i' } },
      ];
    }

    const applications = await Application.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: applications.length, data: applications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PATCH update application status (Admin)
router.patch('/:id/status', protect, async (req, res) => {
  try {
    const { status, notes } = req.body;
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    if (status) application.status = status;
    if (notes !== undefined) application.notes = notes;

    await application.save();
    res.json({ success: true, data: application, message: 'Application status updated' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// GET download candidate resume (Admin)
router.get('/:id/resume', protect, async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application || !application.resumePath) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    if (!fs.existsSync(application.resumePath)) {
      return res.status(404).json({ success: false, message: 'File no longer exists on server' });
    }

    res.download(application.resumePath, application.resumeFileName || 'Resume.pdf');
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE application (Admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    // Try deleting resume file if exists
    if (application.resumePath && fs.existsSync(application.resumePath)) {
      fs.unlinkSync(application.resumePath);
    }

    res.json({ success: true, message: 'Application removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
