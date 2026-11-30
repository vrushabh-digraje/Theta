import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    jobId: {
      type: String,
      default: 'general',
      trim: true,
    },
    jobTitle: {
      type: String,
      default: 'General Application',
      trim: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    totalExperience: {
      type: String,
      default: '',
      trim: true,
    },
    currentCtc: {
      type: String,
      default: '',
      trim: true,
    },
    expectedCtc: {
      type: String,
      default: '',
      trim: true,
    },
    noticePeriod: {
      type: String,
      default: '',
      trim: true,
    },
    linkedin: {
      type: String,
      default: '',
      trim: true,
    },
    resumeFileName: {
      type: String,
      default: '',
    },
    resumePath: {
      type: String,
      default: '',
    },
    resumeFileSize: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['New', 'Reviewed', 'Shortlisted', 'Rejected'],
      default: 'New',
    },
    notes: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

export const Application = mongoose.model('Application', applicationSchema);
