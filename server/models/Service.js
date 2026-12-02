const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Service title is required'],
      trim: true,
      maxlength: 120,
    },
    icon: {
      type: String,
      trim: true,
      default: 'Code2',
    },
    shortDescription: {
      type: String,
      required: [true, 'Service description is required'],
      trim: true,
    },
    deliverables: {
      type: [String],
      default: [],
    },
    tag: {
      type: String,
      trim: true,
      default: 'Custom Build',
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', serviceSchema);
