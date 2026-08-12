import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  techStack: [{
    type: String,
  }],
  architecture: {
    type: String, // Mermaid diagram string or structured text
  },
  fileStructure: {
    type: String,
  },
  generatedCode: [{
    filename: String,
    code: String,
    language: String,
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model('Project', projectSchema);
