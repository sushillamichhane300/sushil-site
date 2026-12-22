import mongoose from "mongoose";

const CvSchema = new mongoose.Schema(
  { data: { type: Buffer, required: true } },
  { timestamps: true }
);

const Cv: mongoose.Model<any> =
  mongoose.models.Cv || mongoose.model("Cv", CvSchema);

export default Cv;
