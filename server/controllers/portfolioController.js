const Profile = require('../models/Profile');
const Project = require('../models/Project');
const Service = require('../models/Service');
const Skill = require('../models/Skill');
const Certification = require('../models/Certification');
const Feedback = require('../models/Feedback');
const { computeRatingStats } = require('./feedbackController');
const { isDbConnected } = require('../config/db');
const {
  defaultProfile,
  defaultServices,
  defaultSkills,
  defaultProjects,
  defaultCertifications,
} = require('../utils/defaultData');

const requireDb = (res) => {
  if (!isDbConnected()) {
    res.status(503).json({
      success: false,
      message: 'Database is not connected. Configure MONGODB_URI in server/.env to save changes.',
    });
    return false;
  }
  return true;
};

// Public aggregate payload with graceful fallback if MongoDB is offline
const getPublicPortfolio = async (_req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.json({
        success: true,
        source: 'fallback',
        data: {
          profile: defaultProfile,
          services: defaultServices.map((s, idx) => ({ ...s, _id: `seed-svc-${idx}` })),
          skills: defaultSkills.map((s, idx) => ({ ...s, _id: `seed-skill-${idx}` })),
          projects: defaultProjects.map((p, idx) => ({ ...p, _id: `seed-proj-${idx}` })),
          certifications: defaultCertifications.map((c, idx) => ({ ...c, _id: `seed-cert-${idx}` })),
          feedback: [],
          feedbackStats: computeRatingStats([]),
        },
      });
    }

    const [profileDoc, services, skills, projects, certifications, feedback] = await Promise.all([
      Profile.findOne().lean(),
      Service.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean(),
      Skill.find().sort({ order: 1, createdAt: 1 }).lean(),
      Project.find().sort({ order: 1, createdAt: -1 }).lean(),
      Certification.find().sort({ order: 1, createdAt: 1 }).lean(),
      Feedback.find({ isApproved: true }).sort({ createdAt: -1 }).lean(),
    ]);

    return res.json({
      success: true,
      source: 'database',
      data: {
        profile: profileDoc || defaultProfile,
        services: services.length ? services : defaultServices,
        skills: skills.length ? skills : defaultSkills,
        projects: projects.length ? projects : defaultProjects,
        certifications: certifications.length ? certifications : defaultCertifications,
        feedback,
        feedbackStats: computeRatingStats(feedback),
      },
    });
  } catch (error) {
    return next(error);
  }
};

// Profile
const getProfile = async (_req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.json({ success: true, data: defaultProfile, source: 'fallback' });
    }
    const profile = await Profile.findOne().lean();
    return res.json({ success: true, data: profile || defaultProfile, source: 'database' });
  } catch (error) {
    return next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    if (!requireDb(res)) return;
    const allowedFields = [
      'fullName',
      'brandSubtitle',
      'professionalTitle',
      'heroHeading',
      'heroSubtitle',
      'heroIntro',
      'availabilityBadge',
      'complianceBadge',
      'aboutHeadline',
      'aboutBio',
      'aboutApproach',
      'location',
      'email',
      'phone',
      'profileImageUrl',
      'resumeUrl',
      'githubUrl',
      'linkedinUrl',
      'experience',
      'education',
      'copyrightText',
    ];

    const payload = {};
    for (const key of allowedFields) {
      if (req.body[key] !== undefined) payload[key] = req.body[key];
    }

    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create({ ...defaultProfile, ...payload });
    } else {
      Object.assign(profile, payload);
      await profile.save();
    }

    return res.json({ success: true, data: profile, message: 'Profile updated successfully.' });
  } catch (error) {
    return next(error);
  }
};

// Generic CRUD factory for clean, modular controllers
const createCrudHandlers = (Model, sortSpec, fallbackItems) => ({
  getAll: async (_req, res, next) => {
    try {
      if (!isDbConnected()) {
        return res.json({
          success: true,
          source: 'fallback',
          data: fallbackItems.map((item, idx) => ({ ...item, _id: `seed-${idx}` })),
        });
      }
      const items = await Model.find().sort(sortSpec).lean();
      return res.json({ success: true, source: 'database', data: items });
    } catch (error) {
      return next(error);
    }
  },
  createOne: async (req, res, next) => {
    try {
      if (!requireDb(res)) return;
      const item = await Model.create(req.body);
      return res.status(201).json({ success: true, data: item });
    } catch (error) {
      return next(error);
    }
  },
  updateOne: async (req, res, next) => {
    try {
      if (!requireDb(res)) return;
      const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!item) {
        return res.status(404).json({ success: false, message: 'Item not found.' });
      }
      return res.json({ success: true, data: item });
    } catch (error) {
      return next(error);
    }
  },
  deleteOne: async (req, res, next) => {
    try {
      if (!requireDb(res)) return;
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) {
        return res.status(404).json({ success: false, message: 'Item not found.' });
      }
      return res.json({ success: true, message: 'Deleted successfully.' });
    } catch (error) {
      return next(error);
    }
  },
});

const projectHandlers = createCrudHandlers(Project, { order: 1, createdAt: -1 }, defaultProjects);
const serviceHandlers = createCrudHandlers(Service, { order: 1, createdAt: 1 }, defaultServices);
const skillHandlers = createCrudHandlers(Skill, { order: 1, createdAt: 1 }, defaultSkills);
const certificationHandlers = createCrudHandlers(
  Certification,
  { order: 1, createdAt: 1 },
  defaultCertifications
);

module.exports = {
  getPublicPortfolio,
  getProfile,
  updateProfile,
  projectHandlers,
  serviceHandlers,
  skillHandlers,
  certificationHandlers,
};
