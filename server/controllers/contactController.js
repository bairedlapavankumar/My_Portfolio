const ContactMessage = require('../models/ContactMessage');
const { isDbConnected } = require('../config/db');
const { sendContactNotification } = require('../utils/sendEmail');

const submitContact = async (req, res, next) => {
  try {
    const { fullName, email, subject, budget, message } = req.body;

    if (!fullName || !fullName.trim()) {
      return res.status(400).json({ success: false, message: 'Full Name is required.' });
    }
    if (!email || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
    }
    if (!subject || !subject.trim()) {
      return res.status(400).json({ success: false, message: 'Subject is required.' });
    }
    if (!message || message.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Please provide project details (at least 10 characters).',
      });
    }

    let emailResult = { sent: false };
    try {
      emailResult = await sendContactNotification({
        fullName: fullName.trim(),
        email: email.trim(),
        subject: subject.trim(),
        budget: (budget || 'Not specified').trim(),
        message: message.trim(),
      });
    } catch (mailError) {
      console.error('[Email] Failed to send inquiry email:', mailError.message);
    }

    let savedRecord = null;
    if (isDbConnected()) {
      savedRecord = await ContactMessage.create({
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        subject: subject.trim(),
        budget: (budget || 'Not specified').trim(),
        message: message.trim(),
        emailSent: Boolean(emailResult.sent),
      });
    }

    return res.status(201).json({
      success: true,
      message:
        'Thank you! Your inquiry has been received. Pavan will review your project details and get back to you shortly.',
      data: savedRecord,
      emailDispatched: Boolean(emailResult.sent),
      savedToDatabase: Boolean(savedRecord),
    });
  } catch (error) {
    return next(error);
  }
};

const getMessages = async (_req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        success: false,
        message: 'Database is not connected.',
      });
    }
    const messages = await ContactMessage.find().sort({ createdAt: -1 }).lean();
    return res.json({ success: true, data: messages });
  } catch (error) {
    return next(error);
  }
};

const updateMessageStatus = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({ success: false, message: 'Database is not connected.' });
    }
    const { status } = req.body;
    if (!['new', 'read', 'replied', 'archived'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' });
    }
    const updated = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Inquiry not found.' });
    }
    return res.json({ success: true, data: updated });
  } catch (error) {
    return next(error);
  }
};

const deleteMessage = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({ success: false, message: 'Database is not connected.' });
    }
    const deleted = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Inquiry not found.' });
    }
    return res.json({ success: true, message: 'Inquiry deleted successfully.' });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  submitContact,
  getMessages,
  updateMessageStatus,
  deleteMessage,
};
