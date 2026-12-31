import mongoose from 'mongoose'

const resumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  resumeTitle: { type: String, required: true, trim: true, maxlength: 150 },
  personalInformation: { type: mongoose.Schema.Types.Mixed, default: {} },
  careerObjective: { type: String, default: '' },
  technicalSkills: { type: mongoose.Schema.Types.Mixed, default: {} },
  projects: { type: mongoose.Schema.Types.Mixed, default: [] },
  education: { type: mongoose.Schema.Types.Mixed, default: [] },
  experience: { type: mongoose.Schema.Types.Mixed, default: {} },
  certifications: { type: mongoose.Schema.Types.Mixed, default: [] },
  achievements: { type: mongoose.Schema.Types.Mixed, default: [] },
  languages: { type: mongoose.Schema.Types.Mixed, default: [] },
  selectedTemplate: { type: String, default: 'modern' },
}, { timestamps: true })

export default mongoose.model('Resume', resumeSchema)
