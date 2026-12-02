const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      required: [true, 'Your name is required'],
      trim: true,
      maxlength: 100,
    },
    roleOrCompany: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    projectTitle: {
      type: String,
      trim: true,
      maxlength: 140,
      default: '',
    },
    rating: {
      type: Number,
      required: [true, 'Please select a star rating from 1 to 5'],
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
    },
    comment: {
      type: String,
      required: [true, 'Please share a short feedback comment'],
      trim: true,
      maxlength: 1000,
    },
    isApproved: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Feedback', feedbackSchema);
