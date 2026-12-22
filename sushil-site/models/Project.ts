import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    hidden: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Project: mongoose.Model<any> =
  mongoose.models.Project || mongoose.model("Project", ProjectSchema);

export default Project;
