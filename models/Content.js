import mongoose from 'mongoose';

// Define schema for saved content
const contentSchema = new mongoose.Schema(
  {
    // Optional: link to the user who saved the content
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false, // set to true later when authentication is enforced
    },

    // Title of the note/article
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },

    // Optional URL (useful for links, articles, images)
    url: {
      type: String,
      trim: true,
    },

    // Type of content
    type: {
      type: String,
      enum: ['note', 'article', 'link', 'image', 'quick-save', 'video', 'other'],
      default: 'note',
      required: [true, 'Type is required'],
    },

    // Main text or body content
    text: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true, // automatically adds createdAt and updatedAt
  }
);

// Create and export the model
const Content = mongoose.model('Content', contentSchema);
export default Content;
