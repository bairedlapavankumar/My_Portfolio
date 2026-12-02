require('dotenv').config();
const Admin = require('../models/Admin');
const Profile = require('../models/Profile');
const Service = require('../models/Service');
const Skill = require('../models/Skill');
const Project = require('../models/Project');
const Certification = require('../models/Certification');
const {
  defaultProfile,
  defaultServices,
  defaultSkills,
  defaultProjects,
  defaultCertifications,
} = require('./defaultData');
const { connectDB, isDbConnected } = require('../config/db');

const seedInitialData = async () => {
  if (!isDbConnected()) return;

  const adminEmail = (process.env.ADMIN_EMAIL || 'pav63874@gmail.com').toLowerCase().trim();
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe@12345';
  const adminName = process.env.ADMIN_NAME || 'Bairedla Pavan Kumar';

  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await Admin.create({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      role: 'admin',
    });
    console.log(`[Seed] Created initial admin account: ${adminEmail}`);
  }

  if ((await Profile.countDocuments()) === 0) {
    await Profile.create(defaultProfile);
    console.log('[Seed] Inserted default profile');
  }

  if ((await Service.countDocuments()) === 0) {
    await Service.insertMany(defaultServices);
    console.log('[Seed] Inserted default services');
  }

  if ((await Skill.countDocuments()) === 0) {
    await Skill.insertMany(defaultSkills);
    console.log('[Seed] Inserted default skills');
  }

  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany(defaultProjects);
    console.log('[Seed] Inserted default projects');
  }

  if ((await Certification.countDocuments()) === 0) {
    await Certification.insertMany(defaultCertifications);
    console.log('[Seed] Inserted default certifications and achievements');
  }
};

if (require.main === module) {
  (async () => {
    const connected = await connectDB();
    if (!connected) {
      console.error('[Seed] Cannot seed because MongoDB is not connected.');
      process.exit(1);
    }
    await seedInitialData();
    console.log('[Seed] Completed successfully.');
    process.exit(0);
  })();
}

module.exports = { seedInitialData };
