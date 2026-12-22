import mongoose from "mongoose";

const schema = new mongoose.Schema(
  { title: String, youtubeId: String },
  { timestamps: true }
);

const Video: mongoose.Model<any> =
  mongoose.models.Video || mongoose.model("Video", schema);

export default Video;
