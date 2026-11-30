import mongoose from 'mongoose';

const emailSettingSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
    },
    isEnabled: {
      type: Boolean,
      default: true,
    },
    senderName: {
      type: String,
      default: 'THETA HR Department',
      trim: true,
    },
    replyTo: {
      type: String,
      default: 'careers@thetacontrols.com',
      trim: true,
    },
    subject: {
      type: String,
      default: 'Application Received - {job_title} | THETA Controls',
      trim: true,
    },
    body: {
      type: String,
      default:
        'Dear {candidate_name},\n\nThank you for your interest in joining THETA Controls & Systems. We have safely received your profile and resume for the role of {job_title}.\n\nOur talent acquisition team will review your qualifications against our engineering benchmarks. If shortlisted, we will reach out to you directly to schedule an interview.\n\nBest regards,\nTHETA Controls HR Team\nPune, India',
    },
  },
  { timestamps: true }
);

export const EmailSetting = mongoose.model('EmailSetting', emailSettingSchema);
