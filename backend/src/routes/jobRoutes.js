import express from 'express';
import { Job } from '../models/Job.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// GET all jobs
router.get('/', async (req, res) => {
  try {
    const showAll = req.query.all === 'true';
    const filter = showAll ? {} : { isActive: true };
    const jobs = await Job.find(filter).sort({ order: 1, createdAt: -1 });
    res.json({ success: true, count: jobs.length, data: jobs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET single job
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findOne({ id: req.params.id }) || await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }
    res.json({ success: true, data: job });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST create job (Admin)
router.post('/', protect, async (req, res) => {
  try {
    const { title, field, experience, location, preferredGender, shortDescription, fullDescription, responsibilities, skills, isActive } = req.body;
    
    // Auto generate id slug if not provided
    const idSlug = req.body.id || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    
    // Check if duplicate id
    const existing = await Job.findOne({ id: idSlug });
    const finalId = existing ? `${idSlug}-${Date.now().toString().slice(-4)}` : idSlug;

    const job = await Job.create({
      id: finalId,
      title,
      field,
      experience,
      location: location || 'Pune, Maharashtra',
      preferredGender: preferredGender || '',
      shortDescription,
      fullDescription: Array.isArray(fullDescription) ? fullDescription : (fullDescription ? fullDescription.split('\n').filter(Boolean) : []),
      responsibilities: Array.isArray(responsibilities) ? responsibilities : (responsibilities ? responsibilities.split('\n').filter(Boolean) : []),
      skills: Array.isArray(skills) ? skills : (skills ? skills.split(',').map((s) => s.trim()).filter(Boolean) : []),
      isActive: isActive !== undefined ? isActive : true,
    });

    res.status(201).json({ success: true, data: job, message: 'Job created successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// PUT update job (Admin)
router.put('/:id', protect, async (req, res) => {
  try {
    let job = await Job.findOne({ id: req.params.id });
    if (!job) {
      job = await Job.findById(req.params.id);
    }
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    const { title, field, experience, location, preferredGender, shortDescription, fullDescription, responsibilities, skills, isActive } = req.body;

    if (title) job.title = title;
    if (field) job.field = field;
    if (experience) job.experience = experience;
    if (location) job.location = location;
    if (preferredGender !== undefined) job.preferredGender = preferredGender;
    if (shortDescription) job.shortDescription = shortDescription;
    if (fullDescription) {
      job.fullDescription = Array.isArray(fullDescription) ? fullDescription : fullDescription.split('\n').filter(Boolean);
    }
    if (responsibilities) {
      job.responsibilities = Array.isArray(responsibilities) ? responsibilities : responsibilities.split('\n').filter(Boolean);
    }
    if (skills) {
      job.skills = Array.isArray(skills) ? skills : skills.split(',').map((s) => s.trim()).filter(Boolean);
    }
    if (isActive !== undefined) job.isActive = isActive;

    await job.save();
    res.json({ success: true, data: job, message: 'Job updated successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// PATCH toggle active status (Admin)
router.patch('/:id/toggle', protect, async (req, res) => {
  try {
    let job = await Job.findOne({ id: req.params.id }) || await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }
    job.isActive = !job.isActive;
    await job.save();
    res.json({ success: true, data: job, message: `Job ${job.isActive ? 'activated' : 'deactivated'} successfully` });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// DELETE job (Admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const job = await Job.findOneAndDelete({ id: req.params.id }) || await Job.findByIdAndDelete(req.params.id);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }
    res.json({ success: true, message: 'Job removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
