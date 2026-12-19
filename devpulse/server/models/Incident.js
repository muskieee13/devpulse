import mongoose from 'mongoose';

export const SEVERITY_LEVELS = ['Low', 'Medium', 'High', 'Critical'];
export const STATUS_VALUES = ['Open', 'In Progress', 'Resolved'];

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Incident title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [120, 'Title cannot exceed 120 characters']
    },
    description: {
      type: String,
      required: [true, 'Incident description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters'],
      maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    service: {
      type: String,
      required: [true, 'Affected service or module is required'],
      trim: true,
      maxlength: [60, 'Service name cannot exceed 60 characters']
    },
    severity: {
      type: String,
      enum: {
        values: SEVERITY_LEVELS,
        message: 'Severity must be one of: Low, Medium, High, Critical'
      },
      default: 'Medium'
    },
    status: {
      type: String,
      enum: {
        values: STATUS_VALUES,
        message: 'Status must be one of: Open, In Progress, Resolved'
      },
      default: 'Open'
    },
    reporter: {
      type: String,
      trim: true,
      default: 'Anonymous',
      maxlength: [60, 'Reporter name cannot exceed 60 characters']
    }
  },
  {
    timestamps: true
  }
);

incidentSchema.index({ status: 1, severity: 1, createdAt: -1 });

const Incident = mongoose.model('Incident', incidentSchema);

export default Incident;
