import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    type: { type: String, required: true },
    course: String,
    subject: String,
    body: String,
    link: String,
    dueDate: String,
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    publishedAt: Date,
  },
  { timestamps: true }
);

const Teaching: mongoose.Model<any> =
  mongoose.models.Teaching || mongoose.model("Teaching", schema);

export default Teaching;
