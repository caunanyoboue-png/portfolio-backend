const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 5000 },
    technologies: { type: [String], default: [] },
    image: { type: String, default: '' },
    githubLink: { type: String, default: '' },
    demoLink: { type: String, default: '' },
  },
  { timestamps: true }
);

ProjectSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('Project', ProjectSchema);
