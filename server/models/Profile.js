const mongoose = require('mongoose');

const experienceItemSchema = new mongoose.Schema(
  {
    role: String,
    organization: String,
    period: String,
    location: String,
    summary: String,
    highlights: [String],
  },
  { _id: false }
);

const educationItemSchema = new mongoose.Schema(
  {
    degree: String,
    institution: String,
    period: String,
    scoreLabel: String,
    scoreValue: String,
    highlights: [String],
  },
  { _id: false }
);

const profileSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    brandSubtitle: { type: String, trim: true, default: 'Freelance Full-Stack Developer' },
    professionalTitle: { type: String, trim: true },
    heroHeading: { type: String, trim: true },
    heroSubtitle: { type: String, trim: true },
    heroIntro: { type: String, trim: true },
    availabilityBadge: { type: String, trim: true },
    complianceBadge: { type: String, trim: true },
    aboutHeadline: { type: String, trim: true },
    aboutBio: { type: String, trim: true },
    aboutApproach: { type: String, trim: true },
    location: { type: String, trim: true },
    email: { type: String, trim: true },
    phone: { type: String, trim: true },
    profileImageUrl: { type: String, trim: true, default: '' },
    resumeUrl: { type: String, trim: true, default: '' },
    githubUrl: { type: String, trim: true, default: '' },
    linkedinUrl: { type: String, trim: true, default: '' },
    experience: { type: [experienceItemSchema], default: [] },
    education: { type: [educationItemSchema], default: [] },
    copyrightText: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', profileSchema);
